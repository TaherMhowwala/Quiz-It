// Permanent, offline question sets used for repeatable application testing.
// Topics in this file are served locally and do not invoke the Gemini API.

const questionSets = {
  operatingSystems: [
    {
      id: 1,
      text: "What is the primary role of an operating system?",
      options: [
        "Manage hardware resources and provide services to applications",
        "Translate all source code into machine code",
        "Design and manage database schemas",
        "Create and host web pages"
      ],
      correctAnswer: "Manage hardware resources and provide services to applications"
    },
    {
      id: 2,
      text: "Which CPU scheduling algorithm selects the process with the shortest next CPU burst?",
      options: [
        "First-Come, First-Served (FCFS)",
        "Shortest Job First (SJF)",
        "Round Robin",
        "Priority Scheduling"
      ],
      correctAnswer: "Shortest Job First (SJF)"
    },
    {
      id: 3,
      text: "Which of the following is NOT one of the four necessary conditions for deadlock?",
      options: [
        "Mutual exclusion",
        "Hold and wait",
        "Resource sharing",
        "Circular wait"
      ],
      correctAnswer: "Resource sharing"
    },
    {
      id: 4,
      text: "What is the main purpose of virtual memory?",
      options: [
        "To let processes use an address space larger than available physical memory",
        "To permanently store files without a file system",
        "To increase the processor's clock speed",
        "To prevent the operating system from using RAM"
      ],
      correctAnswer: "To let processes use an address space larger than available physical memory"
    },
    {
      id: 5,
      text: "What is a system call?",
      options: [
        "A request made by a user program for a service from the operating system kernel",
        "A signal sent only between two hardware devices",
        "A command used to compile JavaScript",
        "A method for increasing CPU cache size"
      ],
      correctAnswer: "A request made by a user program for a service from the operating system kernel"
    }
  ],
  javaScript: [
    {
      id: 1,
      text: "What does the expression typeof null return in JavaScript?",
      options: ["null", "undefined", "object", "boolean"],
      correctAnswer: "object"
    },
    {
      id: 2,
      text: "Which keyword declares a block-scoped variable whose binding cannot be reassigned?",
      options: ["var", "let", "const", "function"],
      correctAnswer: "const"
    },
    {
      id: 3,
      text: "Which operator checks equality of both value and type without type coercion?",
      options: ["=", "==", "===", "!="],
      correctAnswer: "==="
    },
    {
      id: 4,
      text: "Which array method creates a new array by applying a callback to every element?",
      options: ["forEach()", "map()", "push()", "pop()"],
      correctAnswer: "map()"
    },
    {
      id: 5,
      text: "What happens when Promise.all() receives an array of promises and one of them rejects?",
      options: [
        "It waits forever for the remaining promises",
        "It converts the rejected promise into a fulfilled promise",
        "The returned promise rejects",
        "It returns only the fulfilled results"
      ],
      correctAnswer: "The returned promise rejects"
    }
  ]
};

const topicAliases = {
  "operating system": "operatingSystems",
  "operating systems": "operatingSystems",
  "os": "operatingSystems",
  "javascript": "javaScript",
  "java script": "javaScript",
  "js": "javaScript"
};

const normalizeTopic = (topic = "") =>
  String(topic).toLowerCase().trim().replace(/[^a-z0-9]+/g, " ").trim();

/**
 * Return a fresh copy of a locally stored topic set, or null when the topic
 * should continue through the normal AI question-generation flow.
 */
export const getLocalQuestionsForTopic = (topic) => {
  const key = topicAliases[normalizeTopic(topic)];
  if (!key) return null;

  return questionSets[key].map((question) => ({
    ...question,
    options: [...question.options]
  }));
};
