const express = require('express');
const router = express.Router();

const DEFAULT_MODELS = [
  'gemini-3.8-flash',
  'gemini-3.6-flash',
  'gemini-3.5-flash-lite',
];

const QUESTION_SCHEMA = {
  type: 'array',
  items: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      text: { type: 'string' },
      options: {
        type: 'array',
        items: { type: 'string' },
      },
      correctAnswer: { type: 'string' },
    },
    required: ['id', 'text', 'options', 'correctAnswer'],
    additionalProperties: false,
  },
};

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

function getModels() {
  const configured = (process.env.GEMINI_MODELS || '')
    .split(',')
    .map((model) => model.trim())
    .filter((model) => /^[a-zA-Z0-9.-]+$/.test(model));
  return [...new Set(configured.length ? configured : DEFAULT_MODELS)];
}

function getRetryDelay(response, attempt) {
  const retryAfter = Number(response?.headers?.get('retry-after'));
  if (Number.isFinite(retryAfter) && retryAfter > 0) {
    return Math.min(retryAfter * 1000, 8000);
  }
  const baseDelay = attempt === 1 ? 1000 : 2200;
  return baseDelay + Math.floor(Math.random() * 350);
}

function isDailyQuotaError(status, message) {
  if (status !== 429) return false;
  if (/(per minute|per-minute|requests per minute|\bRPM\b)/i.test(message || '')) return false;
  return /(per day|daily|requests per day|per-day|current quota|quota exceeded|quota has been exceeded|limit.*day|\bRPD\b)/i.test(message || '');
}

function isRetryableStatus(status) {
  return [408, 429, 500, 502, 503, 504].includes(status);
}

function extractCandidateText(data) {
  const parts = data?.candidates?.[0]?.content?.parts || [];
  return parts.map((part) => part?.text || '').join('\n').trim();
}

function parseQuestionJson(rawText) {
  const cleaned = String(rawText || '').replace(/```(?:json)?/gi, '').trim();
  if (!cleaned) throw new Error('Gemini returned an empty response.');

  try {
    return JSON.parse(cleaned);
  } catch (_error) {
    const start = cleaned.indexOf('[');
    const end = cleaned.lastIndexOf(']');
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error('Gemini returned a response that was not valid JSON.');
  }
}

function validateQuestions(questions, expectedCount) {
  if (!Array.isArray(questions) || questions.length !== expectedCount) {
    throw new Error(`Gemini returned ${Array.isArray(questions) ? questions.length : 0} questions; ${expectedCount} were requested.`);
  }

  return questions.map((question, index) => {
    const text = typeof question?.text === 'string' ? question.text.trim() : '';
    const options = Array.isArray(question?.options)
      ? question.options.filter((option) => typeof option === 'string').map((option) => option.trim())
      : [];
    let correctAnswer = typeof question?.correctAnswer === 'string'
      ? question.correctAnswer.trim()
      : '';

    if (!text || options.length !== 4 || options.some((option) => !option)) {
      throw new Error(`Gemini returned an invalid format for question ${index + 1}.`);
    }

    if (!options.includes(correctAnswer)) {
      const matchingOption = options.find(
        (option) => option.toLowerCase() === correctAnswer.toLowerCase()
      );
      if (!matchingOption) {
        throw new Error(`Gemini returned an answer that does not match an option in question ${index + 1}.`);
      }
      correctAnswer = matchingOption;
    }

    return {
      id: Number.isFinite(Number(question.id)) ? Number(question.id) : index + 1,
      text,
      options,
      correctAnswer,
    };
  });
}

async function requestQuestionsFromModel({ model, apiKey, topic, difficulty, numQuestions }) {
  const topicText = JSON.stringify(topic);
  const prompt = [
    `Create exactly ${numQuestions} multiple-choice quiz questions about the topic ${topicText}.`,
    `Difficulty: ${difficulty}.`,
    'Each question must be factually accurate, clear, and distinct from the others.',
    'Each question must have exactly four plausible answer options.',
    'The correctAnswer value must exactly match one of the four options, character for character.',
    'Use concise wording. Avoid trick questions, duplicate questions, and ambiguous answers.',
    'Return only the JSON array defined by the response schema. Do not include markdown or commentary.',
  ].join('\n');

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            responseJsonSchema: QUESTION_SCHEMA,
            maxOutputTokens: 8192,
          },
        }),
      }
    );

    if (!response.ok) {
      const responseText = await response.text().catch(() => '');
      let errorPayload = {};
      try {
        errorPayload = responseText ? JSON.parse(responseText) : {};
      } catch (_parseError) {
        errorPayload = { error: { message: responseText } };
      }
      const message = errorPayload?.error?.message || `Gemini API returned HTTP ${response.status}.`;
      const error = new Error(message);
      error.status = response.status;
      error.retryable = isRetryableStatus(response.status) || response.status === 404;
      error.dailyQuota = isDailyQuotaError(response.status, message);
      error.response = response;
      throw error;
    }

    const data = await response.json();
    const candidateText = extractCandidateText(data);
    if (!candidateText) {
      const reason = data?.candidates?.[0]?.finishReason || data?.promptFeedback?.blockReason;
      throw new Error(reason
        ? `Gemini did not return usable questions (${reason}). Try a different topic or wording.`
        : 'Gemini returned an empty response. Please try again.');
    }

    const parsed = parseQuestionJson(candidateText);
    return validateQuestions(parsed, numQuestions);
  } finally {
    clearTimeout(timeout);
  }
}

router.post('/generate', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      message: 'Gemini is not configured on the backend. Add GEMINI_API_KEY to Server/.env and restart the server.',
    });
  }

  const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
  const difficulty = typeof req.body?.difficulty === 'string' ? req.body.difficulty.toLowerCase() : 'easy';
  const rawCount = Number(req.body?.numQuestions);
  const numQuestions = Number.isFinite(rawCount) ? Math.floor(rawCount) : 5;

  if (!topic || topic.length > 100) {
    return res.status(400).json({ message: 'Enter a topic between 1 and 100 characters.' });
  }
  if (!['easy', 'medium', 'hard'].includes(difficulty)) {
    return res.status(400).json({ message: 'Difficulty must be easy, medium, or hard.' });
  }
  if (numQuestions < 1 || numQuestions > 20) {
    return res.status(400).json({ message: 'Choose between 1 and 20 questions.' });
  }

  const models = getModels();
  let lastError = null;

  for (const model of models) {
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        const questions = await requestQuestionsFromModel({
          model,
          apiKey,
          topic,
          difficulty,
          numQuestions,
        });
        return res.json({ questions, model });
      } catch (error) {
        lastError = error;
        const status = error.status || (error.name === 'AbortError' ? 408 : 0);
        console.warn(`[Gemini] ${model} attempt ${attempt} failed${status ? ` (HTTP ${status})` : ''}: ${error.message}`);

        if (error.dailyQuota) {
          return res.status(429).json({
            message: 'The Gemini daily free-tier quota has been reached for this Google AI project. Wait for the quota reset or use a project/model with available quota.',
          });
        }

        if (status === 401 || status === 403) {
          return res.status(status).json({
            message: 'Gemini rejected the backend API key or project permissions. Verify the key in Server/.env and confirm that this Google AI Studio project has Gemini API access.',
          });
        }

        if (status === 400) {
          return res.status(400).json({
            message: 'Gemini rejected the request format (HTTP 400). Check the generation settings and schema in Server/routes/quiz.js.',
          });
        }

        const canRetry = error.retryable || error.name === 'AbortError' || error.name === 'TypeError';
        if (!canRetry) break;

        if (attempt < 2) {
          await sleep(getRetryDelay(error.response, attempt));
        }
      }
    }
  }

  const lastStatus = lastError?.status;
  const message = lastStatus === 429
    ? 'Gemini is rate-limiting this project. The application tried its available fallback models; wait a little before trying again.'
    : 'Gemini is temporarily unavailable or overloaded. The application retried and tried fallback models, but none responded successfully. Please try again shortly.';

  return res.status(lastStatus === 429 ? 429 : 503).json({ message });
});

module.exports = router;
