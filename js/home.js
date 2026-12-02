import { COURSE, STAGES } from "./catalog.js";
import { hrefTo } from "./paths.js";
import { learnedRatio, persianDigits, resetProgress, stageClear } from "./progress.js";
import { resumeStage } from "./pager.js";
import { mountShell } from "./shell.js";

mountShell({ depth: 0 });

const path = document.querySelector("#path");
const start = document.querySelector("#continue");
const reset = document.querySelector("#reset-progress");
const meter = document.querySelector("#meter");

function paint() {
  const ratio = learnedRatio();
  meter.textContent = `${persianDigits(ratio.percent)}٪ مطالب را بدون خطا یاد گرفته‌ای؛ ${persianDigits(ratio.done)} صفحه از ${persianDigits(ratio.total)}.`;
  const orb = document.querySelector("#progress-orb");
  if (orb) {
    orb.style.setProperty("--p", String(ratio.percent));
    const figure = orb.querySelector("span");
    if (figure) figure.textContent = `${persianDigits(ratio.percent)}٪`;
  }
  const resume = resumeStage();
  start.href = hrefTo(0, resume.href);
  start.textContent = ratio.done === 0 ? "شروع درس" : ratio.done === ratio.total ? "برو به جمع‌بندی" : `ادامه: ${resume.title}`;

  path.replaceChildren();
  let chapter = "";
  STAGES.forEach((stage, index) => {
    if (stage.chapter !== chapter) {
      chapter = stage.chapter;
      const heading = document.createElement("h3");
      heading.className = "mt-6 text-sm font-semibold text-pine";
      heading.textContent = chapter;
      path.append(heading);
    }
    const clear = stage.topic ? stageClear(stage) : false;
    const card = document.createElement("a");
    card.href = hrefTo(0, stage.href);
    card.className = "flex items-start gap-3 rounded-2xl border border-line bg-white px-4 py-3 hover:border-pine";
    const badge = !stage.topic ? "آزاد" : clear ? "یاد گرفته" : "باز";
    const badgeClass = !stage.topic ? "status-new" : clear ? "status-ok" : "status-mid";
    card.innerHTML = `
      <span class="mt-0.5 w-8 shrink-0 text-sm font-semibold text-ink/50">${index + 1}</span>
      <span class="min-w-0 flex-1">
        <span class="flex items-center justify-between gap-3">
          <span class="font-semibold">${stage.title}</span>
          <span class="${badgeClass} shrink-0 rounded-full px-2 py-1 text-xs">${badge}</span>
        </span>
        <span class="mt-1 block text-sm leading-7 text-ink/70">${stage.blurb}</span>
      </span>`;
    path.append(card);
  });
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
