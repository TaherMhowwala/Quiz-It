import { useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";
import "./Quiz.css";
import { getLocalQuestionsForTopic } from "../../../data/localQuestions";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:4000").replace(/\/+$/, "");
const DEFAULT_QUESTION_COUNT = 5;
const MIN_QUESTION_COUNT = 1;
const MAX_QUESTION_COUNT = 20;
const MIN_TIMER_DURATION = 1;
const MAX_TIMER_DURATION = 3600;

const safeInteger = (value, fallback, min, max) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, Math.floor(parsed)));
};

const validateQuestionSet = (value, expectedCount) => {
  if (!Array.isArray(value) || value.length !== expectedCount) {
    throw new Error(`The quiz service returned an incomplete question set. Please try again.`);
  }

  return value.map((question, index) => {
    const text = typeof question?.text === "string" ? question.text.trim() : "";
    const options = Array.isArray(question?.options)
      ? question.options.filter((option) => typeof option === "string").map((option) => option.trim())
      : [];
    const correctAnswer = typeof question?.correctAnswer === "string"
      ? question.correctAnswer.trim()
      : "";

    if (!text || options.length !== 4 || options.some((option) => !option) || !options.includes(correctAnswer)) {
      throw new Error(`Question ${index + 1} was returned in an invalid format. Please try again.`);
    }

    return {
      id: Number.isFinite(Number(question.id)) ? Number(question.id) : index + 1,
      text,
      options,
      correctAnswer,
    };
  });
};

function Quiz() {
  const [config, setConfig] = useState({
    topic: "",
    difficulty: "easy",
    numQuestions: DEFAULT_QUESTION_COUNT,
    timerType: "individual",
    timerDuration: 10,
  });

  const [showConfigModal, setShowConfigModal] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [error, setError] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]);
  const [timer, setTimer] = useState(10);
  const [totalTime, setTotalTime] = useState(50);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [actualTimeTaken, setActualTimeTaken] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const nextButtonRef = useRef(null);
  const transitionTimeoutRef = useRef(null);
  const isFinishingRef = useRef(false);

  const localQuestionsForTopic = getLocalQuestionsForTopic(config.topic);
  const requestedQuestionCount = safeInteger(
    config.numQuestions,
    DEFAULT_QUESTION_COUNT,
    MIN_QUESTION_COUNT,
    MAX_QUESTION_COUNT
  );
  const isUsingLocalQuestions = Boolean(
    localQuestionsForTopic && requestedQuestionCount <= localQuestionsForTopic.length
  );
  const progress = questions.length > 0
    ? ((currentQuestionIndex + 1) / questions.length) * 100
    : 0;

  useEffect(() => {
    const savedTopic = localStorage.getItem("selectedTopic");
    const savedDifficulty = localStorage.getItem("selectedDifficulty");
    const savedNumQuestions = localStorage.getItem("numQuestions");

    setConfig((previous) => ({
      ...previous,
      ...(savedTopic ? { topic: savedTopic } : {}),
      ...(savedDifficulty && ["easy", "medium", "hard"].includes(savedDifficulty)
        ? { difficulty: savedDifficulty }
        : {}),
      ...(savedNumQuestions
        ? { numQuestions: safeInteger(savedNumQuestions, DEFAULT_QUESTION_COUNT, MIN_QUESTION_COUNT, MAX_QUESTION_COUNT) }
        : {}),
    }));
  }, []);

  useEffect(() => () => {
    if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
  }, []);

  const handleTopicChange = (event) => {
    const topic = event.target.value;
    setConfig((previous) => ({ ...previous, topic }));
    localStorage.setItem("selectedTopic", topic);
  };

  const handleDifficultyChange = (event) => {
    const difficulty = event.target.value;
    setConfig((previous) => ({ ...previous, difficulty }));
    localStorage.setItem("selectedDifficulty", difficulty);
  };

  const handleNumQuestionsChange = (event) => {
    const numQuestions = safeInteger(
      event.target.value,
      config.numQuestions,
      MIN_QUESTION_COUNT,
      MAX_QUESTION_COUNT
    );
    setConfig((previous) => ({ ...previous, numQuestions }));
    localStorage.setItem("numQuestions", String(numQuestions));
  };

  const handleTimerDurationChange = (event) => {
    // Keep the raw value while the user edits so the field can be cleared completely.
    setConfig((previous) => ({ ...previous, timerDuration: event.target.value }));
  };

  const handleCompletion = async () => {
    if (!config.topic.trim()) {
      throw new Error("Please enter a topic before starting the quiz.");
    }

    const questionCount = safeInteger(
      config.numQuestions,
      DEFAULT_QUESTION_COUNT,
      MIN_QUESTION_COUNT,
      MAX_QUESTION_COUNT
    );
    const localQuestionSet = getLocalQuestionsForTopic(config.topic);

    // Use saved questions when the local bank can satisfy the requested count.
    // Requests above the local bank size are generated through the Gemini backend.
    if (localQuestionSet && questionCount <= localQuestionSet.length) {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      const selectedLocalQuestions = localQuestionSet.slice(0, questionCount);
      setQuestions(selectedLocalQuestions);
      localStorage.setItem("quizQuestions", JSON.stringify(selectedLocalQuestions));
      return selectedLocalQuestions;
    }

    const requestBody = {
      topic: config.topic.trim(),
      difficulty: config.difficulty,
      numQuestions: questionCount,
    };

    let response;
    try {
      response = await fetch(`${API_BASE_URL}/quiz/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });
    } catch {
      throw new Error("Could not reach the Quiz It backend. Make sure the Server is running and VITE_API_URL points to it.");
    }

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(payload.message || payload.error || `Quiz generation failed (HTTP ${response.status}). Please try again.`);
    }

    const aiQuestions = validateQuestionSet(payload.questions, requestBody.numQuestions);
    setQuestions(aiQuestions);
    localStorage.setItem("quizQuestions", JSON.stringify(aiQuestions));
    return aiQuestions;
  };

  const handleConfigSubmit = async () => {
    if (!config.topic.trim()) {
      setError("Please enter a topic before starting the quiz.");
      return;
    }

    const timerDurationValue = Number(config.timerDuration);
    if (
      config.timerDuration === "" ||
      !Number.isInteger(timerDurationValue) ||
      timerDurationValue < MIN_TIMER_DURATION ||
      timerDurationValue > MAX_TIMER_DURATION
    ) {
      setError(
        `Timer duration must be a whole number between ${MIN_TIMER_DURATION} and ${MAX_TIMER_DURATION}.`
      );
      return;
    }

    setError(null);
    setIsLoading(true);
    localStorage.removeItem("quizQuestions");

    try {
      const generatedQuestions = await handleCompletion();
      if (!generatedQuestions?.length) {
        throw new Error("No questions were returned. Please try again.");
      }

      const timerDuration = timerDurationValue;
      setQuestions(generatedQuestions);
      setShowConfigModal(false);
      setQuizStarted(true);
      setTimer(timerDuration);
      setTotalTime(
        config.timerType === "individual"
          ? timerDuration * generatedQuestions.length
          : timerDuration * 60
      );
      setStartTime(new Date());
      setUserAnswers([]);
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setQuizFinished(false);
      isFinishingRef.current = false;
    } catch (generationError) {
      console.error("Quiz generation failed:", generationError);
      setError(generationError.message || "Failed to generate questions. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const finishQuiz = useCallback(async (answers) => {
    if (isFinishingRef.current) return;
    isFinishingRef.current = true;

    const endTime = new Date();
    const timeTaken = startTime ? (endTime - startTime) / 1000 : 0;
    setActualTimeTaken(timeTaken);
    setQuizFinished(true);
    setQuizStarted(false);

    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const finalScore = answers.filter(
        (answer, index) => answer === questions[index]?.correctAnswer
      ).length;

      const detailedResults = {
        date: new Date().toISOString(),
        topic: config.topic,
        difficulty: config.difficulty,
        timeTaken,
        score: finalScore,
        totalQuestions: questions.length,
        questions: questions.map((question, index) => ({
          questionText: question.text,
          options: question.options,
          correctAnswer: question.correctAnswer,
          userAnswer: answers[index] || "Not answered",
          isCorrect: answers[index] === question.correctAnswer,
        })),
      };

      await axios.post(`${API_BASE_URL}/results/SaveQuizResults`, detailedResults, {
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
      });
    } catch (saveError) {
      console.error("Could not save quiz results:", saveError);
    }
  }, [config, questions, startTime]);

  const advanceQuestion = useCallback(() => {
    if (isTransitioning || !quizStarted || isFinishingRef.current) return;
    setIsTransitioning(true);
    transitionTimeoutRef.current = setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex((previous) => Math.min(previous + 1, questions.length - 1));
        setTimer(config.timerDuration);
        setSelectedOption(null);
        setIsTransitioning(false);
      } else {
        setIsTransitioning(false);
        finishQuiz(userAnswers);
      }
    }, 300);
  }, [isTransitioning, quizStarted, currentQuestionIndex, questions.length, config.timerDuration, finishQuiz, userAnswers]);

  const handleAnswerSelect = (answer) => {
    if (isTransitioning) return;
    setSelectedOption(answer);
    setUserAnswers((previous) => {
      const updated = [...previous];
      updated[currentQuestionIndex] = answer;
      return updated;
    });
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Enter" && quizStarted && !quizFinished && !showConfigModal) {
        advanceQuestion();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [advanceQuestion, quizStarted, quizFinished, showConfigModal]);

  useEffect(() => {
    if (!quizStarted || quizFinished || isTransitioning) return undefined;

    const interval = setInterval(() => {
      if (config.timerType === "individual") {
        setTimer((previous) => Math.max(0, previous - 1));
      } else {
        setTotalTime((previous) => Math.max(0, previous - 1));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [quizStarted, quizFinished, isTransitioning, config.timerType, currentQuestionIndex]);

  useEffect(() => {
    if (!quizStarted || quizFinished || isTransitioning) return;
    if (config.timerType === "individual" && timer === 0) {
      advanceQuestion();
    } else if (config.timerType === "collective" && totalTime === 0) {
      finishQuiz(userAnswers);
    }
  }, [timer, totalTime, quizStarted, quizFinished, isTransitioning, config.timerType, advanceQuestion, finishQuiz, userAnswers]);

  const calculateScore = () => userAnswers.filter(
    (answer, index) => answer === questions[index]?.correctAnswer
  ).length;

  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const calculatePercentage = () => questions.length > 0
    ? Math.round((calculateScore() / questions.length) * 100)
    : 0;

  const getFeedback = () => {
    const percentage = calculatePercentage();
    if (percentage >= 90) return "Excellent!";
    if (percentage >= 70) return "Great job!";
    if (percentage >= 50) return "Good effort!";
    return "Keep practicing!";
  };

  return (
    <div className="quiz-page-wrapper z-0 dark:bg-black dark:text-white">
      {showConfigModal && (
        <div className="quiz-modal dark:border-gray-700 dark:bg-gray-950 shadow-lg">
          <span className="text-transparent bg-clip-text bg-gradient-to-r quiz-modal-title from-blue-500 to-indigo-600">
            Quiz Configuration
          </span>
          {error && <div className="quiz-error-message" role="alert">{error}</div>}

          <label className="quiz-label dark:text-white">
            Topic:
            <input
              type="text"
              value={config.topic}
              onChange={handleTopicChange}
              className="quiz-input dark:bg-black/50 dark:text-white dark:placeholder-gray-300"
              placeholder="Enter a topic for your quiz"
              maxLength={100}
            />
          </label>

          <label className="quiz-label dark:text-white">
            Difficulty:
            <select
              value={config.difficulty}
              onChange={handleDifficultyChange}
              className="quiz-input dark:bg-black/50 dark:text-white"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </label>

          <label className="quiz-label dark:text-white">
            Number of Questions:
            <input
              type="number"
              min={MIN_QUESTION_COUNT}
              max={MAX_QUESTION_COUNT}
              step="1"
              required
              value={config.numQuestions}
              onChange={handleNumQuestionsChange}
              className="quiz-input dark:bg-black/50 dark:text-white"
            />
          </label>

          <label className="quiz-label dark:text-white">
            Timer Type:
            <select
              value={config.timerType}
              onChange={(event) => setConfig((previous) => ({ ...previous, timerType: event.target.value }))}
              className="quiz-input dark:bg-black/50 dark:text-white"
            >
              <option value="individual">Individual</option>
              <option value="collective">Collective</option>
            </select>
          </label>

          <label className="quiz-label dark:text-white">
            Timer Duration ({config.timerType === "individual" ? "seconds" : "minutes"}):
            <input
              type="number"
              min={MIN_TIMER_DURATION}
              max={MAX_TIMER_DURATION}
              step="1"
              required
              value={config.timerDuration}
              onChange={handleTimerDurationChange}
              className="quiz-input dark:bg-black/50 dark:text-white"
            />
          </label>

          <button
            onClick={handleConfigSubmit}
            className="quiz-button dark:bg-green-500 dark:hover:bg-green-600"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="quiz-spinner-container">
                <div className="quiz-spinner" />
                {isUsingLocalQuestions ? "Loading Saved Questions..." : "Generating Questions..."}
              </div>
            ) : "Start Quiz"}
          </button>

          {isLoading && (
            <div className="quiz-generating-message">
              {isUsingLocalQuestions
                ? "Preparing your saved questions..."
                : "Generating your quiz. Temporary Gemini capacity issues are handled automatically..."}
            </div>
          )}
        </div>
      )}

      {quizStarted && !quizFinished && (
        <div className="quiz-container shadow-md dark:bg-white/5">
          <div className="quiz-progress-container">
            <div className="quiz-progress-bar" style={{ width: `${progress}%` }} />
          </div>

          <h2 className="quiz-question-title">
            <span className="quiz-question-number">{currentQuestionIndex + 1}</span>
            Question {currentQuestionIndex + 1} of {questions.length}
          </h2>

          <p className="quiz-question-text dark:text-white">
            {questions[currentQuestionIndex]?.text}
          </p>

          <div className="quiz-options-container">
            {questions[currentQuestionIndex]?.options.map((option, index) => (
              <button
                key={`${currentQuestionIndex}-${index}`}
                onClick={() => handleAnswerSelect(option)}
                className={`quiz-option-button ${selectedOption === option ? "quiz-option-selected" : ""} dark:bg-black dark:hover:bg-gray-600 dark:text-white`}
              >
                {option}
              </button>
            ))}
          </div>

          <button
            ref={nextButtonRef}
            onClick={advanceQuestion}
            className="quiz-next-button dark:bg-blue-600 dark:hover:bg-blue-700"
            disabled={isTransitioning}
          >
            {currentQuestionIndex < questions.length - 1 ? "Next" : "Finish"}
          </button>

          <p className="quiz-keyboard-hint dark:text-gray-400">Press Enter to go to the next question</p>

          {config.timerType === "individual" ? (
            <p className="quiz-timer dark:text-red-400">Time Remaining: {timer} seconds</p>
          ) : (
            <p className="quiz-timer dark:text-red-400">Total Time Remaining: {formatTime(totalTime)}</p>
          )}
        </div>
      )}

      {quizFinished && (
        <div className="quiz-results-container dark:bg-black dark:text-white">
          <div className="quiz-results-card dark:bg-white/5 dark:text-white">
            <h2 className="quiz-results-title">Quiz Results</h2>

            <div className="quiz-score-circle dark:bg-black dark:border-gray-600">
              <div className="quiz-score-inner dark:bg-black">
                <span className="quiz-score-value dark:text-white">{calculateScore()}/{questions.length}</span>
                <span className="quiz-score-percentage">{calculatePercentage()}%</span>
              </div>
            </div>

            <div className="quiz-feedback">{getFeedback()}</div>

            <div className="quiz-results-details dark:bg-white/5">
              <div className="quiz-result-item">
                <span className="quiz-result-label dark:text-white">Topic:</span>
                <span className="quiz-result-value dark:text-white">{config.topic || "General"}</span>
              </div>
              <div className="quiz-result-item">
                <span className="quiz-result-label dark:text-white">Difficulty:</span>
                <span className="quiz-result-value dark:text-white capitalize">{config.difficulty}</span>
              </div>
              <div className="quiz-result-item">
                <span className="quiz-result-label dark:text-white">Time taken:</span>
                <span className="quiz-result-value dark:text-white">{actualTimeTaken.toFixed(2)} seconds</span>
              </div>
            </div>

            <div className="quiz-review-summary" aria-label="Answer summary">
              <span className="quiz-review-summary-item quiz-review-summary-correct">
                <span aria-hidden="true">✓</span> {calculateScore()} Correct
              </span>
              <span className="quiz-review-summary-item quiz-review-summary-incorrect">
                <span aria-hidden="true">✕</span> {questions.filter((question, index) =>
                  Boolean(userAnswers[index]) && userAnswers[index] !== question.correctAnswer
                ).length} Incorrect
              </span>
              <span className="quiz-review-summary-item quiz-review-summary-unanswered">
                <span aria-hidden="true">–</span> {questions.filter((_question, index) => !userAnswers[index]).length} Unanswered
              </span>
            </div>

            {!localStorage.getItem("token") && (
              <div className="quiz-not-logged-in-message dark:bg-transparent">
                You&apos;re not logged in. Your results and review are available here, but won&apos;t be saved to your profile.
              </div>
            )}
          </div>

          <section className="quiz-review-section" aria-labelledby="quiz-review-title">
            <div className="quiz-review-heading">
              <div>
                <h3 id="quiz-review-title">Review Your Answers</h3>
                <p>See which answers were correct and learn from every question.</p>
              </div>
              <div className="quiz-review-legend" aria-label="Answer indicator legend">
                <span><span className="quiz-review-legend-tick" aria-hidden="true">✓</span> Correct answer</span>
                <span><span className="quiz-review-legend-cross" aria-hidden="true">✕</span> Your wrong answer</span>
              </div>
            </div>

            <div className="quiz-review-questions">
              {questions.map((question, questionIndex) => {
                const userAnswer = userAnswers[questionIndex];
                const isUnanswered = !userAnswer;
                const isCorrect = userAnswer === question.correctAnswer;
                const questionStatus = isUnanswered ? "unanswered" : isCorrect ? "correct" : "incorrect";

                return (
                  <article
                    className={`quiz-review-question quiz-review-question-${questionStatus}`}
                    key={`${question.id ?? "question"}-${questionIndex}`}
                  >
                    <div className="quiz-review-question-heading">
                      <h4>Question {questionIndex + 1}</h4>
                      <span className={`quiz-review-status quiz-review-status-${questionStatus}`}>
                        {isUnanswered ? "Not answered" : isCorrect ? "Correct" : "Incorrect"}
                      </span>
                    </div>

                    <p className="quiz-review-question-text">{question.text}</p>

                    <div className="quiz-review-options">
                      {question.options.map((option, optionIndex) => {
                        const isUserAnswer = userAnswer === option;
                        const isCorrectAnswer = question.correctAnswer === option;
                        const optionState = isCorrectAnswer
                          ? "correct"
                          : isUserAnswer
                            ? "wrong"
                            : "neutral";

                        return (
                          <div
                            className={`quiz-review-option quiz-review-option-${optionState}`}
                            key={`${questionIndex}-${optionIndex}`}
                          >
                            <span className="quiz-review-option-label">
                              {String.fromCharCode(65 + optionIndex)}.
                            </span>
                            <span className="quiz-review-option-text">{option}</span>
                            {isCorrectAnswer && (
                              <span className="quiz-review-option-indicator quiz-review-indicator-correct">
                                <span aria-hidden="true">✓</span>
                                {isUserAnswer ? "Your answer · Correct" : "Correct answer"}
                              </span>
                            )}
                            {isUserAnswer && !isCorrectAnswer && (
                              <span className="quiz-review-option-indicator quiz-review-indicator-wrong">
                                <span aria-hidden="true">✕</span> Your answer
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className={`quiz-review-feedback quiz-review-feedback-${questionStatus}`}>
                      {isUnanswered ? (
                        <>
                          <strong>You didn&apos;t answer this question.</strong>
                          <span> Correct answer: {question.correctAnswer}</span>
                        </>
                      ) : isCorrect ? (
                        <strong>✓ Well done! You selected the correct answer.</strong>
                      ) : (
                        <>
                          <strong>✕ Your answer was incorrect.</strong>
                          <span> You selected: {userAnswer}. Correct answer: {question.correctAnswer}</span>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <button
            onClick={() => {
              setShowConfigModal(true);
              setQuizFinished(false);
              setError(null);
              isFinishingRef.current = false;
            }}
            className="quiz-button quiz-new-button dark:bg-green-500 dark:hover:bg-green-600"
          >
            New Quiz
          </button>
        </div>
      )}
    </div>
  );
}

export default Quiz;
