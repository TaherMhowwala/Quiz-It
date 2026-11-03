import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock3,
  History,
  Lightbulb,
  ListChecks,
  MousePointerClick,
  SlidersHorizontal,
  Sparkles,
  Target,
  Timer,
  Trophy,
  UserRound,
  Zap,
} from "lucide-react";
import "./HowToPlay.css";

const steps = [
  {
    number: "01",
    icon: <Target size={22} />,
    title: "Choose what you want to practise",
    description:
      "Start with a subject, chapter, skill, or any topic you would like to test yourself on. You can type a topic on the Home page or choose one of the suggested topics to get started faster.",
    detail: "Examples: Data Structures, Operating Systems, World History, or Python basics.",
  },
  {
    number: "02",
    icon: <SlidersHorizontal size={22} />,
    title: "Set up your quiz",
    description:
      "On the Quiz Configuration screen, enter or refine your topic, select a difficulty, decide how many questions to attempt, and choose the timer that suits your session.",
    detail: "Choose Easy, Medium, or Hard and set between 1 and 20 questions.",
  },
  {
    number: "03",
    icon: <Sparkles size={22} />,
    title: "Let Quiz It prepare your questions",
    description:
      "Quiz It uses a built-in practice set when a matching set can cover the number of questions you requested. Otherwise, it asks its Gemini-powered question-generation service to prepare a fresh, topic-based set of multiple-choice questions.",
    detail: "Keep the app connected to its backend while a generated quiz is being prepared.",
  },
  {
    number: "04",
    icon: <MousePointerClick size={22} />,
    title: "Answer, move forward, and finish",
    description:
      "Select one option for each question, then use Next to continue. The on-screen progress indicator helps you see how far you have reached. You can also press Enter to move to the next question.",
    detail: "Your selected timer controls the countdown; the quiz moves on or ends when the time runs out.",
  },
];

const completionFeatures = [
  {
    icon: <Trophy size={22} />,
    title: "Your score at a glance",
    description:
      "See your total score, accuracy percentage, and a short performance message as soon as the quiz is complete.",
  },
  {
    icon: <ListChecks size={22} />,
    title: "A question-by-question review",
    description:
      "Check every question, identify correct, incorrect, and unanswered items, compare your choice with the correct option, and understand where you slipped.",
  },
  {
    icon: <Clock3 size={22} />,
    title: "A summary of your attempt",
    description:
      "Review the topic, selected difficulty, time taken, and the number of correct, incorrect, and unanswered questions.",
  },
  {
    icon: <History size={22} />,
    title: "A record of your progress",
    description:
      "When you are signed in, completed quiz results are saved to your account. Visit Results to explore your quiz history and performance analytics.",
  },
];

function HowToPlay() {
  const navigate = useNavigate();

  return (
    <main className="howto-page">
      <div className="howto-ambient howto-ambient-one" aria-hidden="true" />
      <div className="howto-ambient howto-ambient-two" aria-hidden="true" />

      <section className="howto-hero">
        <div className="howto-container howto-hero-grid">
          <div className="howto-hero-copy">
            <div className="howto-eyebrow">
              <Sparkles size={15} /> YOUR QUICK-START GUIDE
            </div>
            <h1>
              Turn a topic into a <span>learning moment.</span>
            </h1>
            <p className="howto-hero-description">
              Creating a quiz with Quiz It is simple. Pick a subject, customise
              your session, answer the questions, and use your results to decide
              what to revise next.
            </p>
            <div className="howto-hero-actions">
              <button
                type="button"
                className="howto-button howto-button-primary"
                onClick={() => navigate("/quiz")}
              >
                Create a quiz <ArrowRight size={18} />
              </button>
              <button
                type="button"
                className="howto-button howto-button-secondary"
                onClick={() => navigate("/")}
              >
                Explore topics
              </button>
            </div>
            <div className="howto-hero-note">
              <CheckCircle2 size={16} /> No account needed to try a quiz. Sign
              in to keep your results.
            </div>
          </div>

          <div className="howto-preview-wrap" aria-label="Quiz setup preview">
            <div className="howto-preview-glow" aria-hidden="true" />
            <div className="howto-preview-card">
              <div className="howto-preview-topline">
                <span className="howto-preview-brand">
                  <span className="howto-preview-brand-icon">
                    <Lightbulb size={17} />
                  </span>
                  Quiz It
                </span>
                <span className="howto-preview-badge">QUICK PREVIEW</span>
              </div>
              <div className="howto-preview-heading">
                <span>YOUR NEXT SESSION</span>
                <h2>Make practice count.</h2>
              </div>
              <div className="howto-preview-topic">
                <span className="howto-preview-label">TOPIC</span>
                <strong>Data Structures &amp; Algorithms</strong>
              </div>
              <div className="howto-preview-settings">
                <div>
                  <span className="howto-preview-label">DIFFICULTY</span>
                  <strong className="howto-chip howto-chip-blue">Medium</strong>
                </div>
                <div>
                  <span className="howto-preview-label">QUESTIONS</span>
                  <strong className="howto-chip">10 questions</strong>
                </div>
              </div>
              <div className="howto-preview-timer">
                <div className="howto-timer-icon"><Timer size={17} /></div>
                <div>
                  <strong>Choose your pace</strong>
                  <span>Per-question or full-quiz timer</span>
                </div>
                <Zap size={18} className="howto-preview-zap" />
              </div>
              <div className="howto-preview-progress">
                <div className="howto-preview-progress-copy">
                  <span>QUIZ PROGRESS</span>
                  <strong>Question 3 of 10</strong>
                </div>
                <div className="howto-progress-track"><span /></div>
              </div>
            </div>
            <div className="howto-floating-tag">
              <span><CheckCircle2 size={15} /></span>
              Learn as you go
            </div>
          </div>
        </div>
      </section>

      <section className="howto-steps-section">
        <div className="howto-container">
          <div className="howto-section-heading">
            <span className="howto-section-kicker">THE PROCESS</span>
            <h2>How to create and play a quiz</h2>
            <p>Four simple steps take you from choosing a topic to reviewing what you have learned.</p>
          </div>

          <div className="howto-steps-grid">
            {steps.map((step) => (
              <article className="howto-step-card" key={step.number}>
                <div className="howto-step-card-top">
                  <span className="howto-step-number">{step.number}</span>
                  <span className="howto-step-icon">{step.icon}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <div className="howto-step-tip">
                  <Lightbulb size={16} />
                  <span>{step.detail}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="howto-timer-panel">
            <div className="howto-timer-panel-icon"><Timer size={24} /></div>
            <div className="howto-timer-panel-copy">
              <h3>Choose the timer style that works for you</h3>
              <p>
                <strong>Individual:</strong> the countdown is set separately for
                each question. <strong>Collective:</strong> one countdown runs
                for the entire quiz. Set the duration before starting.
              </p>
            </div>
            <div className="howto-timer-options">
              <span><Clock3 size={15} /> Per question</span>
              <span><Timer size={15} /> Whole quiz</span>
            </div>
          </div>
        </div>
      </section>

      <section className="howto-complete-section">
        <div className="howto-container">
          <div className="howto-section-heading howto-section-heading-light">
            <span className="howto-section-kicker">AFTER YOU FINISH</span>
            <h2>Your quiz is more than just a score.</h2>
            <p>
              Quiz It gives you a clear view of your attempt and practical ways
              to learn from the questions you answered.
            </p>
          </div>

          <div className="howto-completion-grid">
            {completionFeatures.map((feature, index) => (
              <article className="howto-completion-card" key={feature.title}>
                <div className="howto-completion-icon">{feature.icon}</div>
                <span className="howto-completion-index">0{index + 1}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>

          <div className="howto-result-strip">
            <div className="howto-result-strip-copy">
              <span className="howto-result-strip-kicker">YOUR LEARNING DASHBOARD</span>
              <h3>See how your performance changes over time.</h3>
              <p>
                Sign in and open Results to view saved attempts, total quizzes,
                average accuracy, average time, best-performing topic, and
                progress charts for topic distribution and accuracy trends.
                You can also open past attempts to revisit their detailed
                answer breakdowns.
              </p>
            </div>
            <div className="howto-analytics-visual" aria-hidden="true">
              <div className="howto-analytics-topline"><span /><span /><span /></div>
              <div className="howto-analytics-stats">
                <div><span>AVG. ACCURACY</span><strong>82%</strong></div>
                <div><span>QUIZZES</span><strong>12</strong></div>
              </div>
              <div className="howto-bars">
                <i /><i /><i /><i /><i /><i /><i />
              </div>
              <div className="howto-analytics-caption"><BarChart3 size={15} /> Progress overview</div>
            </div>
          </div>
        </div>
      </section>

      <section className="howto-account-section">
        <div className="howto-container howto-account-grid">
          <div className="howto-account-icon"><UserRound size={25} /></div>
          <div>
            <h2>Want to keep track of every attempt?</h2>
            <p>
              You can take a quiz without signing in. Create an account or log
              in before your next attempt to save completed results and build
              your personal practice history.
            </p>
          </div>
          <button
            type="button"
            className="howto-button howto-button-primary"
            onClick={() => navigate("/login")}
          >
            Sign in <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <section className="howto-faq-section">
        <div className="howto-container howto-faq-inner">
          <div>
            <span className="howto-section-kicker">GOOD TO KNOW</span>
            <h2>A few quick answers</h2>
          </div>
          <div className="howto-faq-list">
            <details>
              <summary>How many questions can I add?</summary>
              <p>You can set a quiz to contain anywhere from 1 to 20 questions.</p>
            </details>
            <details>
              <summary>Can I take a quiz without creating an account?</summary>
              <p>Yes. Your current score and answer review are shown after completion, but the attempt is not saved to a profile unless you are signed in.</p>
            </details>
            <details>
              <summary>Can I try another quiz on the same topic?</summary>
              <p>Yes. Select New Quiz on the results screen to configure another session.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="howto-bottom-cta">
        <div className="howto-container howto-bottom-cta-inner">
          <div className="howto-bottom-cta-icon"><BookOpen size={23} /></div>
          <div>
            <h2>Ready to put your knowledge to the test?</h2>
            <p>Pick a topic and make your next study session count.</p>
          </div>
          <button
            type="button"
            className="howto-button howto-button-white"
            onClick={() => navigate("/")}
          >
            Start practising <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </main>
  );
}

export default HowToPlay;
