import {
  FaBrain,
  FaBookOpen,
  FaBolt,
  FaCheckCircle,
  FaCloud,
  FaCode,
  FaDatabase,
  FaPalette,
  FaServer,
  FaNetworkWired,
  FaSlidersH,
  FaClipboardCheck,
  FaChartLine,
  FaLightbulb,
  FaPlay,
} from "react-icons/fa";

const workflowSteps = [
  {
    number: "01",
    icon: FaBookOpen,
    title: "Choose a topic",
    description:
      "Start with a suggested subject or enter your own topic. Quiz It uses the topic you provide to prepare a focused multiple-choice quiz.",
    detail: "Example: Operating Systems, JavaScript, or Python",
    color: "from-blue-500 to-cyan-500",
    iconBg: "bg-blue-500",
  },
  {
    number: "02",
    icon: FaSlidersH,
    title: "Configure your quiz",
    description:
      "Set the number of questions and choose a timer duration that suits your practice session before starting.",
    detail: "You control the length and pace of the attempt.",
    color: "from-violet-500 to-purple-500",
    iconBg: "bg-violet-500",
  },
  {
    number: "03",
    icon: FaBrain,
    title: "Generate the questions",
    description:
      "Once you select a topic and configure your quiz, Quiz It sends your request to the backend, which communicates with the Gemini API to generate relevant multiple-choice questions dynamically. The generated questions are then delivered to the quiz interface..",
    detail: "AI-powered question generation tailored to your selected topic.",
    color: "from-fuchsia-500 to-pink-500",
    iconBg: "bg-fuchsia-500",
  },
  {
    number: "04",
    icon: FaPlay,
    title: "Attempt the quiz",
    description:
      "Answer the multiple-choice questions within the selected time. The quiz interface keeps the questions and available options together for a straightforward attempt.",
    detail: "Select an option and manage your time as you go.",
    color: "from-emerald-500 to-teal-500",
    iconBg: "bg-emerald-500",
  },
  {
    number: "05",
    icon: FaClipboardCheck,
    title: "Review every answer",
    description:
      "After submission, revisit the questions and see which responses were correct or incorrect. Wrong selections are marked with a cross, while the correct answer is highlighted with a tick.",
    detail: "Understand mistakes instead of seeing only a final score.",
    color: "from-orange-500 to-amber-500",
    iconBg: "bg-orange-500",
  },
  {
    number: "06",
    icon: FaChartLine,
    title: "Check your result",
    description:
      "See your score and the time taken to complete the quiz. Use the answer review to identify topics that may need more practice.",
    detail: "A quick summary to guide your next practice session.",
    color: "from-indigo-500 to-blue-600",
    iconBg: "bg-indigo-500",
  },
];

const technologies = [
  {
    name: "React.js",
    category: "Frontend",
    description: "Builds the interactive quiz interface and reusable page components.",
    icon: FaCode,
    color: "text-sky-500",
    iconBg: "bg-sky-500/10",
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    description: "Provides responsive layouts, utility-based styling, and dark-mode support.",
    icon: FaPalette,
    color: "text-cyan-500",
    iconBg: "bg-cyan-500/10",
  },
  {
    name: "Node.js",
    category: "Backend runtime",
    description: "Runs the server-side application and handles backend operations.",
    icon: FaServer,
    color: "text-green-500",
    iconBg: "bg-green-500/10",
  },
  {
    name: "Express.js",
    category: "Backend framework",
    description: "Provides the API routes that connect the frontend with backend services.",
    icon: FaNetworkWired,
    color: "text-slate-600 dark:text-slate-300",
    iconBg: "bg-slate-500/10",
  },
  {
    name: "MongoDB",
    category: "Database",
    description: "Stores application data used by the platform.",
    icon: FaDatabase,
    color: "text-emerald-500",
    iconBg: "bg-emerald-500/10",
  },
  {
    name: "Gemini API",
    category: "AI integration",
    description: "Generates topic-based quiz questions for supported quiz requests.",
    icon: FaBrain,
    color: "text-violet-500",
    iconBg: "bg-violet-500/10",
  },
  {
    name: "Vite",
    category: "Development tool",
    description: "Powers the frontend development server and production build workflow.",
    icon: FaBolt,
    color: "text-amber-500",
    iconBg: "bg-amber-500/10",
  },
  {
    name: "Render",
    category: "Deployment",
    description: "Used as a hosting platform for deploying the application.",
    icon: FaCloud,
    color: "text-orange-500",
    iconBg: "bg-orange-500/10",
  },
];

function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-black relative overflow-hidden transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative z-10 w-full px-4 py-16 md:py-20 text-center dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="mb-7 flex justify-center">
            <div className="group relative inline-block">
              <p className="text-base font-semibold pt-2 text-indigo-600 dark:text-indigo-400">
                <span className="relative">
                  About the Project
                  <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-indigo-500 group-hover:w-full transition-all duration-500"></span>
                </span>
              </p>
              <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-3 h-3 bg-indigo-100 dark:bg-indigo-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-snug md:leading-tight mb-6">
            Making{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Self-Assessment
            </span>{" "}
            Smarter
          </h1>

          <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mx-auto w-full max-w-3xl">
            Quiz It is a college project that explores how artificial intelligence
            can make everyday study practice more interactive. Students can enter
            a topic, set up a multiple-choice quiz, answer questions within a
            chosen time, and review their responses after submission. Gemini API
            integration supports on-demand question generation, while a small
            local question bank keeps selected test topics available without an
            API request.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {["Topic-based quizzes", "AI-assisted generation", "Answer review"].map(
              (label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-indigo-100 dark:border-indigo-900 bg-indigo-50/80 dark:bg-indigo-950/50 px-4 py-2 text-sm font-medium text-indigo-700 dark:text-indigo-300"
                >
                  <FaCheckCircle className="text-xs" />
                  {label}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Project Goal */}
      <section className="relative z-10 py-12 md:py-16 dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid md:grid-cols-[auto_1fr] gap-6 md:gap-8 items-start bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-7 md:p-11 shadow-xl shadow-indigo-500/15">
            <div className="bg-white/15 border border-white/20 p-4 rounded-2xl w-fit">
              <FaLightbulb className="text-3xl text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-100 mb-2">
                Project objective
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Practice, understand, and improve
              </h2>
              <p className="text-base md:text-lg text-blue-100 leading-relaxed mb-4">
                The goal of Quiz It is to bring quiz creation and answer review
                into one simple workflow. Instead of preparing a separate set of
                questions for every practice session, a learner can provide a
                subject and use the platform to create a focused quiz.
              </p>
              <p className="text-blue-100 leading-relaxed">
                As a student-built project, Quiz It also demonstrates the
                integration of a modern web interface, backend APIs, database
                services, and an AI model in a practical learning application.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 py-16 md:py-20 dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-14 md:mb-16">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400 mb-3">
              The learning flow
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              How Quiz It Works
            </h2>
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              From choosing a subject to understanding your mistakes, each step
              is designed to make a practice session clear and useful.
            </p>
          </div>

          <div className="max-w-5xl mx-auto relative">
            <div className="absolute left-5 md:left-1/2 top-3 bottom-3 w-0.5 md:-translate-x-1/2 bg-gradient-to-b from-blue-400 via-violet-500 to-indigo-600"></div>

            <div className="space-y-6 md:space-y-8">
              {workflowSteps.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] gap-x-3 md:gap-x-5 items-start"
                  >
                    <div className="relative z-10 col-start-1 row-start-1 md:col-start-2 flex justify-center">
                      <div
                        className={`${item.iconBg} w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-black/10 ring-4 ring-white dark:ring-black`}
                      >
                        <Icon className="text-lg md:text-xl text-white" />
                      </div>
                    </div>

                    <div
                      className={`col-start-2 row-start-1 md:row-start-1 ${
                        index % 2 === 0 ? "md:col-start-1" : "md:col-start-3"
                      }`}
                    >
                      <article className="group relative bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-0.5 transition-all duration-300">
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
                            {item.title}
                          </h3>
                          <span className="shrink-0 text-xs font-bold tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/70 px-2.5 py-1 rounded-full">
                            {item.number}
                          </span>
                        </div>
                        <p className="text-sm md:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                          {item.description}
                        </p>
                        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-start gap-2">
                          <span
                            className={`mt-0.5 h-2 w-2 rounded-full bg-gradient-to-r ${item.color} shrink-0`}
                          ></span>
                          <p className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400">
                            {item.detail}
                          </p>
                        </div>
                      </article>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="relative z-10 py-16 md:py-20 dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12 md:mb-14">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400 mb-3">
              Under the hood
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Our Technology
            </h2>
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Quiz It brings together frontend, backend, database, and AI tools
              to deliver a complete quiz-generation and practice experience.
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {technologies.map((tech) => {
              const Icon = tech.icon;

              return (
                <article
                  key={tech.name}
                  className="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/80 p-5 md:p-6 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl ${tech.iconBg} flex items-center justify-center`}
                    >
                      <Icon className={`text-2xl ${tech.color}`} />
                    </div>
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-full">
                      {tech.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {tech.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {tech.description}
                  </p>
                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-500 to-indigo-600 group-hover:w-full transition-all duration-500"></div>
                </article>
              );
            })}
          </div>

          <p className="max-w-4xl mx-auto text-center text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-7">
            Technology descriptions reflect the roles these tools play in the
            current Quiz It implementation.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-16 md:py-20 dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-700 dark:to-indigo-800 rounded-3xl p-8 md:p-12 shadow-2xl shadow-indigo-500/15">
            <h2 className="text-3xl md:text-4xl font-bold mb-5 text-white">
              Ready to Put Your Knowledge to the Test?
            </h2>
            <p className="text-base md:text-lg text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Choose a topic, create a quiz, and use the answer review to learn
              from every attempt. Start exploring Quiz It today.
            </p>
            <a
              href="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-700 font-bold rounded-xl shadow-lg hover:bg-blue-50 hover:scale-105 transition-all duration-300"
            >
              Try Quiz It Now
              <FaBolt className="text-sm" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
