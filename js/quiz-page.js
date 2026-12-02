import { TOPICS } from "./catalog.js";
import { hrefTo } from "./paths.js";
import { clearQuiz, quizReport, recordQuiz } from "./progress.js";
import { QUESTIONS } from "./quiz-data.js";
import { mountShell } from "./shell.js";
import { mountTex } from "./tex.js";

mountShell({ depth: 0, active: "quiz" });
mountTex();

const card = document.querySelector("#quiz-card");
const report = document.querySelector("#quiz-report");
let index = 0;

function topicTitle(id) {
  return TOPICS.find((topic) => topic.id === id)?.title || id;
}

function topicHref(id) {
  return TOPICS.find((topic) => topic.id === id)?.href || "index.html";
}

function renderQuestion() {
  const question = QUESTIONS[index];
  card.dataset.locked = "no";
  card.classList.remove("hidden");
  report.classList.add("hidden");
  card.innerHTML = `
    <p class="text-xs text-ink/60">سؤال ${index + 1} از ${QUESTIONS.length} · ${topicTitle(question.topic)}</p>
    <h2 class="mt-2 text-lg font-semibold leading-8">${question.prompt}</h2>
    <div class="mt-4 grid gap-2" id="choices"></div>
    <p id="why" class="mt-4 hidden text-sm leading-7"></p>
    <button id="next" type="button" class="mt-4 hidden rounded-full bg-pine px-4 py-2 text-sm text-white">بعدی</button>`;
  const choices = card.querySelector("#choices");
  for (const choice of question.choices) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "rounded-xl border border-line bg-white px-4 py-3 text-right text-sm leading-7 hover:border-pine";
    button.textContent = choice.label;
    button.addEventListener("click", () => answer(question, choice.id, button));
    choices.append(button);
  }
  card.querySelector("#next").addEventListener("click", () => {
    index += 1;
    if (index >= QUESTIONS.length) renderReport();
    else renderQuestion();
  });
  mountTex(card);
}

function answer(question, choiceId, button) {
  if (card.dataset.locked === "yes") return;
  card.dataset.locked = "yes";
  const correct = choiceId === question.answer;
  recordQuiz(question.id, { topic: question.topic, correct });
  button.classList.add(correct ? "border-pine" : "border-clay", correct ? "bg-moss" : "bg-orange-50");
  const rightIndex = question.choices.findIndex((item) => item.id === question.answer);
  card.querySelectorAll("#choices button")[rightIndex].classList.add("border-pine", "bg-moss");
  const why = card.querySelector("#why");
  why.classList.remove("hidden");
  why.className = `mt-4 text-sm leading-7 ${correct ? "text-pine" : "text-clay"}`;
  why.textContent = `${correct ? "درست." : "نادرست."} ${question.why}`;
  mountTex(why);
  const next = card.querySelector("#next");
  next.classList.remove("hidden");
  next.textContent = index === QUESTIONS.length - 1 ? "نتیجه" : "بعدی";
}

function renderReport() {
  card.classList.add("hidden");
  report.classList.remove("hidden");
  const data = quizReport();
  const groups = {};
  for (const question of QUESTIONS) {
    groups[question.topic] = groups[question.topic] || { total: 0, correct: 0, wrong: [] };
    groups[question.topic].total += 1;
    const row = data.quiz[question.id];
    if (row?.correct) groups[question.topic].correct += 1;
    else groups[question.topic].wrong.push(question.prompt);
  }
  const list = report.querySelector("#topic-results");
  list.replaceChildren();
  for (const [topic, row] of Object.entries(groups)) {
    const learned = row.wrong.length === 0;
    const item = document.createElement("li");
    item.className = "rounded-2xl border border-line bg-white p-4";
    item.innerHTML = `
      <div class="flex items-center justify-between gap-3">
        <a class="font-semibold hover:text-pine" href="${hrefTo(0, topicHref(topic))}">${topicTitle(topic)}</a>
        <span class="${learned ? "status-ok" : "status-review"} rounded-full px-2 py-1 text-xs">${learned ? "یاد گرفته" : "نیاز به مرور"}</span>
      </div>
      <p class="mt-2 text-sm leading-7">${row.correct} از ${row.total} درست.</p>
      ${
        row.wrong.length
          ? `<ul class="mt-2 list-disc pr-5 text-sm leading-7 text-clay">${row.wrong.map((text) => `<li>${text}</li>`).join("")}</ul>`
          : ""
      }`;
    list.append(item);
  }
  mountTex(list);
}

document.querySelector("#retry").addEventListener("click", () => {
  clearQuiz();
  index = 0;
  card.dataset.locked = "no";
  renderQuestion();
});

renderQuestion();
