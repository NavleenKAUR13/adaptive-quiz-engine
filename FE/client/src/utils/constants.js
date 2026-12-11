// Same values as Phase 2 js/questions.js, js/sm2.js and js/progress.js (display metadata only).
export const TEST_SIZE = 6;
export const Q_SECONDS = 30;

export const SUBJECTS = [
  { key: "HTML", name: "HTML", icon: "📄", desc: "Structure of the web — tags, semantics, forms.", chip: "sky" },
  { key: "CSS", name: "CSS", icon: "🎨", desc: "Styling, layout, Flexbox, Grid and responsive design.", chip: "sky" },
  { key: "JavaScript", name: "JavaScript", icon: "💻", desc: "Language fundamentals, DOM and async basics.", chip: "sky" },
  { key: "Python", name: "Python", icon: "🐍", desc: "Syntax, data types, functions and core built-ins.", chip: "lemon" },
  { key: "Java", name: "Java", icon: "☕", desc: "OOP fundamentals, JVM, collections and syntax.", chip: "lemon" },
  { key: "C++", name: "C++", icon: "⚙️", desc: "Pointers, memory, OOP and core language features.", chip: "lemon" },
  { key: "Aptitude", name: "Aptitude", icon: "🧮", desc: "Quantitative reasoning, ratios, speed and averages.", chip: "rose" },
  { key: "DBMS", name: "DBMS", icon: "🗄️", desc: "SQL, keys, normalization and transactions.", chip: "rose" },
  { key: "OS", name: "OS", icon: "🖥️", desc: "Processes, scheduling, memory and deadlocks.", chip: "rose" },
];

export const ACHIEVEMENTS = [
  { id: "first_test", icon: "🎯", label: "First Test Completed" },
  { id: "streak_3", icon: "🔥", label: "3 Day Streak" },
  { id: "streak_7", icon: "🔥", label: "7 Day Streak" },
  { id: "mastered_10", icon: "🧠", label: "10 Questions Mastered" },
  { id: "perfect", icon: "💯", label: "100% Accuracy on a Test" },
  { id: "top10", icon: "🏆", label: "Top 10 on the Leaderboard" },
];

// background colours the original markup used for rotating icon chips
export const CHIP_BG = [undefined, "var(--mint)", "var(--lemon)", "var(--sky)", "var(--accent-soft)"];
