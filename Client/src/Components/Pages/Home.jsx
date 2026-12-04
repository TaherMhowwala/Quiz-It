import { useState } from "react";
import {
  FaBrain,
  FaClock,
  FaChartLine,
  FaArrowRight,
  FaRegLightbulb,
  FaBookOpen,
  FaCheckCircle,
} from "react-icons/fa";
import { IoMdRocket } from "react-icons/io";
import { useNavigate } from "react-router-dom";

function Home() {
  const [selectedTopic, setSelectedTopic] = useState("");
  const navigate = useNavigate();

  const handleTopicClick = () => {
    localStorage.setItem("selectedTopic", selectedTopic);
    navigate("/Quiz");
  };

  const handleTopicButtonClick = (topic) => {
    localStorage.setItem("selectedTopic", topic);
    navigate("/Quiz");
  };

  const handleGenerateClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const popularTopics = [
    "Operating Systems",
    "JavaScript",
    "Data Structures & Algorithms",
    "Computer Networks",
    "Database Management Systems",
    "Python Programming",
    "Web Development",
    "Cybersecurity",
    "Artificial Intelligence",
    "Cloud Computing",
    "Math Basics",
    "World History",
    "Physics Principles",
    "Biology Facts",
    "Chemistry Elements",
    "Countries & Capitals",
    "English Grammar",
    "Current Affairs",
  ];

  const practiceFeatures = [
    {
      icon: <FaBrain className="text-3xl text-blue-600 dark:text-blue-400" />,
      iconBg: "bg-blue-100 dark:bg-blue-900/30",
      title: "Active Recall",
      description:
        "Test what you remember by answering questions yourself. Active practice helps you identify what you understand and what needs another look.",
    },
    {
      icon: <FaClock className="text-3xl text-purple-600 dark:text-purple-400" />,
      iconBg: "bg-purple-100 dark:bg-purple-900/30",
      title: "Set Your Own Pace",
      description:
        "Choose the number of questions and set a timer that suits your practice session, whether you are revising quickly or taking your time.",
    },
    {
      icon: <FaChartLine className="text-3xl text-indigo-600 dark:text-indigo-400" />,
      iconBg: "bg-indigo-100 dark:bg-indigo-900/30",
      title: "Learn from Your Answers",
      description:
        "When the quiz ends, review the answers you selected, see which ones were correct, and check the right answer for any mistakes.",
    },
  ];

  const quizFeatures = [
    {
      icon: <FaRegLightbulb className="text-xl text-blue-600 dark:text-blue-400" />,
      iconBg: "bg-blue-100 dark:bg-blue-900/30",
      title: "AI-Assisted Question Generation",
      description:
        "Enter a subject and Quiz It can use the Gemini API to generate a topic-based set of multiple-choice questions.",
    },
    {
      icon: <FaBookOpen className="text-xl text-purple-600 dark:text-purple-400" />,
      iconBg: "bg-purple-100 dark:bg-purple-900/30",
      title: "Explore Any Topic",
      description:
        "Enter a topic of your choice and let AI generate relevant quiz questions for you. Learn beyond predefined question banks with dynamically generated practice sessions tailored to your interests.",
    },
    {
      icon: <FaClock className="text-xl text-indigo-600 dark:text-indigo-400" />,
      iconBg: "bg-indigo-100 dark:bg-indigo-900/30",
      title: "Flexible Quiz Setup",
      description:
        "Choose how many questions you want to attempt and configure a timer before starting your quiz.",
    },
    {
      icon: <FaCheckCircle className="text-xl text-cyan-600 dark:text-cyan-400" />,
      iconBg: "bg-cyan-100 dark:bg-cyan-900/30",
      title: "Clear Answer Review",
      description:
        "After submitting, use the answer review to distinguish correct and incorrect selections and learn the correct option for each missed question.",
    },
  ];

  return (
   
    <div className="bg-white dark:bg-black text-gray-900 dark:text-white transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative z-10 isolate overflow-hidden dark:bg-black w-full px-4 py-12 md:py-20 text-center">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-200/40 dark:bg-blue-900/20 blur-3xl" />
          <div className="absolute right-0 top-24 h-64 w-64 rounded-full bg-indigo-200/30 dark:bg-indigo-900/20 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md rounded-full border border-blue-100 dark:border-gray-700 shadow-sm">
            <IoMdRocket className="text-lg text-blue-600 dark:text-blue-400" />
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
              Topic-based practice, made simple
            </p>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-gray-900 dark:text-white leading-tight tracking-tight">
            Turn Any Topic into a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600">
              Quiz
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Quiz It is an AI-assisted quiz platform for focused self-assessment.
            Choose a subject, set up your session, answer multiple-choice
            questions, and review your results to see where you can improve.
          </p>

          <div className="flex flex-col items-center justify-center mt-8">
            <div className="flex w-full max-w-2xl group transition-all duration-300 hover:shadow-xl focus-within:shadow-xl rounded-xl shadow-lg bg-white/80 dark:bg-slate-950/90 backdrop-blur-md border border-blue-100 dark:border-gray-700 overflow-hidden">
              <input
                type="text"
                value={selectedTopic}
                onChange={(e) => {
                  setSelectedTopic(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleTopicClick();
                }}
                placeholder="What topic would you like to practise?"
                aria-label="Enter a quiz topic"
                className="min-w-0 flex-grow px-5 sm:px-6 py-4 bg-transparent text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none"
              />
              <button
                type="button"
                className="hidden sm:flex px-6 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold items-center gap-2 transition-all hover:from-blue-600 hover:to-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                onClick={handleTopicClick}
              >
                Start Quiz <FaArrowRight />
              </button>
            </div>
            <button
              type="button"
              className="mt-3 sm:hidden px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-full flex items-center justify-center gap-2 transition-all hover:from-blue-600 hover:to-indigo-700"
              onClick={handleTopicClick}
            >
              Start Quiz <FaArrowRight />
            </button>

            <div className="mt-9 w-full">
              <div className="mb-4">
                <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Need an idea? Start with a popular topic
                </p>
              </div>
              <div className="flex flex-wrap gap-3 justify-center max-w-5xl mx-auto">
                {popularTopics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => {
                      setSelectedTopic(topic);
                      handleTopicButtonClick(topic);
                    }}
                    className="px-4 py-2.5 bg-white/80 dark:bg-slate-950/90 text-gray-700 dark:text-gray-200 font-medium rounded-full border border-gray-200 dark:border-gray-700 shadow-sm hover:border-blue-300 dark:hover:border-indigo-500 hover:bg-blue-50 dark:hover:bg-slate-900 hover:shadow-md transition-all duration-200 text-sm backdrop-blur-sm hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
              <span className="inline-flex items-center gap-2">
                <FaBookOpen className="text-blue-500" /> Choose a topic
              </span>
              <span className="inline-flex items-center gap-2">
                <FaClock className="text-blue-500" /> Set your timer
              </span>
              <span className="inline-flex items-center gap-2">
                <FaCheckCircle className="text-blue-500" /> Review your answers
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Features Section */}
      <section className="relative z-10 dark:bg-black py-12 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">
              A better way to practise
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Make Every Attempt Count
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
              Simple tools that help turn a topic into an active learning
              session.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {practiceFeatures.map((feature) => (
              <article
                key={feature.title}
                className="group bg-white/80 dark:bg-gray-800/50 backdrop-blur-sm p-7 md:p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
              >
                <div
                  className={`${feature.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quiz Features Section */}
      <section className="relative z-10 py-12 sm:py-20 dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3">
              Made for your study routine
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Everything You Need for a Quiz
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
              From question generation to answer review, the process stays
              straightforward.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {quizFeatures.map((feature) => (
              <article
                key={feature.title}
                className="bg-gradient-to-br from-blue-50/90 to-indigo-50/80 dark:from-gray-900 dark:to-gray-800 p-7 md:p-8 rounded-2xl shadow-md border border-blue-100/80 dark:border-gray-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex-shrink-0 w-12 h-12 ${feature.iconBg} rounded-xl flex items-center justify-center`}
                  >
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-14 sm:py-20 dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="relative max-w-5xl mx-auto overflow-hidden text-center bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-800 rounded-2xl p-8 md:p-12 shadow-xl">
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
            <div className="pointer-events-none absolute -left-20 -bottom-28 h-72 w-72 rounded-full border-[35px] border-white/10" />
            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-100 mb-3">
                Your next practice session starts here
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-5 text-white">
                Ready to Test What You Know?
              </h2>
              <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Pick a topic, create a quiz, and use your results to decide what
                to revise next.
              </p>
              <button
                type="button"
                onClick={handleGenerateClick}
                className="px-8 py-4 bg-white text-blue-700 font-bold rounded-lg shadow-lg hover:bg-blue-50 hover:scale-[1.03] transition-all duration-300 inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
              >
                Start Learning <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
    
  );
}

export default Home;
