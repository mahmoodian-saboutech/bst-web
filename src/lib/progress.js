import { STAGES, TOPICS } from "./catalog.js";

const TASK_LABELS = {
  "why-step": "اولین مقایسه",
  inorder: "میان‌ترتیب",
  sample: "نمونهٔ تصادفی",
  "valid-balanced": "درخت معتبر",
  grandchild: "نوه در جای غلط",
  skew: "درخت مورب",
  duplicate: "کلید تکراری",
  "letter-g": "جست‌وجوی G",
  "letter-k": "جست‌وجوی K",
  "number-7": "جست‌وجوی ۷",
  "click-ends": "کمینه و بیشینه",
  "insert-7": "درج ۷",
  "insert-0": "درج ۰",
  "insert-6": "درج تکراری",
  leaf: "حذف برگ",
  one: "حذف با یک فرزند",
  two: "حذف با دو فرزند",
  "short-perm": "درخت کوتاه",
  table: "زمان BST",
  "count-n3": "شمارش مسیرها",
  mu: "معنی μ",
  jensen: "جنسن",
  rank: "رتبهٔ ریشه",
  skeleton: "اسکلت",
};

export function taskLabel(id) {
  return TASK_LABELS[id] || id;
}

export function neededTasks(topic) {
  return TOPICS.find((item) => item.id === topic)?.tasks ?? 1;
}

const KEY = "aut-bst-lesson-v1";

function empty() {
  return { lessons: {}, quiz: {} };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const data = JSON.parse(raw);
    return { lessons: data.lessons || {}, quiz: data.quiz || {} };
  } catch {
    return empty();
  }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
  window.dispatchEvent(new CustomEvent("bst-progress"));
}

export function resetProgress() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new CustomEvent("bst-progress"));
}

export function recordTask(topic, taskId, { passed, mistakes, revealed = false }) {
  const data = loadProgress();
  const lesson = data.lessons[topic] || { tasks: {} };
  lesson.tasks[taskId] = {
    passed: Boolean(passed),
    mistakes: mistakes || 0,
    revealed: Boolean(revealed),
    at: Date.now(),
  };
  data.lessons[topic] = lesson;
  save(data);
}

export function recordQuiz(questionId, { topic, correct }) {
  const data = loadProgress();
  data.quiz[questionId] = { topic, correct: Boolean(correct), at: Date.now() };
  save(data);
}

export function clearQuiz() {
  const data = loadProgress();
  data.quiz = {};
  save(data);
}

export function lessonReport(topic) {
  const tasks = loadProgress().lessons[topic]?.tasks || {};
  const list = Object.entries(tasks).map(([id, row]) => ({ id, ...row }));
  const passed = list.filter((row) => row.passed && !row.revealed);
  const weak = list.filter((row) => !row.passed || row.mistakes > 0 || row.revealed);
  return { tasks: list, passed: passed.length, weak };
}

export function quizReport() {
  const quiz = loadProgress().quiz;
  const byTopic = {};
  for (const topic of TOPICS) byTopic[topic.id] = { correct: 0, wrong: 0, wrongIds: [] };
  for (const [id, row] of Object.entries(quiz)) {
    if (!byTopic[row.topic]) byTopic[row.topic] = { correct: 0, wrong: 0, wrongIds: [] };
    if (row.correct) byTopic[row.topic].correct += 1;
    else {
      byTopic[row.topic].wrong += 1;
      byTopic[row.topic].wrongIds.push(id);
    }
  }
  return { quiz, byTopic, answered: Object.keys(quiz).length };
}

export function persianDigits(value) {
  return String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);
}

export function learnedRatio() {
  const required = STAGES.filter((stage) => stage.topic);
  const done = required.filter((stage) => stageClear(stage)).length;
  const percent = required.length ? Math.round((100 * done) / required.length) : 0;
  return { done, total: required.length, percent };
}

export function stageClear(stage) {
  const ids = stage.tasks || (stage.task ? [stage.task] : null);
  if (!ids) return true;
  const saved = loadProgress().lessons[stage.topic]?.tasks || {};
  return ids.every((id) => {
    const row = saved[id];
    return Boolean(row && row.passed && row.mistakes === 0 && !row.revealed);
  });
}

export function topicStatus(topic) {
  const lesson = lessonReport(topic);
  const quiz = quizReport().byTopic[topic] || { correct: 0, wrong: 0 };
  const clean = lesson.tasks.filter((row) => row.passed && !row.revealed && row.mistakes === 0).length;
  const problems = lesson.weak;
  if (lesson.tasks.length === 0 && quiz.correct + quiz.wrong === 0) {
    return { key: "new", label: "هنوز شروع نشده" };
  }
  if (quiz.wrong > 0 || problems.length > 0) {
    return { key: "review", label: "نیاز به مرور" };
  }
  if (clean >= neededTasks(topic)) {
    return { key: "ok", label: quiz.correct > 0 ? "یاد گرفته" : "تمرین را درست حل کرده" };
  }
  return { key: "mid", label: "در حال یادگیری" };
}
