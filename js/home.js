import { COURSE, TOPICS } from "./catalog.js";
import { taskLabel } from "./progress.js";
import { hrefTo } from "./paths.js";
import { lessonReport, quizReport, resetProgress, topicStatus } from "./progress.js";
import { mountShell } from "./shell.js";
import { mountTex } from "./tex.js";

mountShell({ depth: 0, active: "home" });
mountTex();

const board = document.querySelector("#board");
const reset = document.querySelector("#reset-progress");

function paint() {
  const quiz = quizReport();
  board.replaceChildren();
  for (const topic of TOPICS) {
    const status = topicStatus(topic.id);
    const lesson = lessonReport(topic.id);
    const q = quiz.byTopic[topic.id] || { correct: 0, wrong: 0 };
    const card = document.createElement("a");
    card.href = hrefTo(0, topic.href);
    card.className = "block rounded-2xl border border-line bg-white p-4 hover:border-pine";
    const weak = lesson.weak.map((row) => taskLabel(row.id));
    card.innerHTML = `
      <div class="flex items-start justify-between gap-3">
        <h2 class="text-base font-semibold">${topic.title}</h2>
        <span class="status-${status.key} shrink-0 rounded-full px-2 py-1 text-xs">${status.label}</span>
      </div>
      <p class="mt-2 text-sm leading-7 text-ink/75">${topic.summary}</p>
      <p class="mt-3 text-xs leading-6 text-ink/60">تمرین درست: ${lesson.passed} · آزمون: ${q.correct} درست${q.wrong ? `، ${q.wrong} نادرست` : ""}</p>
      ${
        weak.length
          ? `<p class="mt-1 text-xs leading-6 text-clay">هنوز ناپایدار: ${weak.join("، ")}</p>`
          : ""
      }`;
    board.append(card);
  }
  const quizLink = document.createElement("a");
  quizLink.href = "quiz.html";
  quizLink.className = "block rounded-2xl border border-line bg-[#142033] p-4 text-white hover:bg-[#1d314c]";
  quizLink.innerHTML = `<h2 class="text-base font-semibold">آزمون جمع‌بندی</h2><p class="mt-2 text-sm leading-7 text-white/75">${quiz.answered} سؤال پاسخ داده شده. نتیجه به تفکیک موضوع همین‌جا می‌ماند.</p>`;
  board.append(quizLink);
}

paint();
window.addEventListener("bst-progress", paint);
reset?.addEventListener("click", () => {
  resetProgress();
  paint();
});

document.querySelector("#makers").textContent = COURSE.makers;
document.querySelector("#professor").textContent = COURSE.professor;
document.querySelector("#course").textContent = COURSE.title;
document.querySelector("#school").textContent = COURSE.school;
