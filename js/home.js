import { COURSE, STAGES } from "./catalog.js";
import { CHAPTER_ICONS, STAGE_ICONS, icon } from "./icons.js";
import { mountTex } from "./tex.js";
import { hrefTo } from "./paths.js";
import { learnedRatio, persianDigits, resetProgress, stageClear } from "./progress.js";
import { resumeStage } from "./pager.js";
import { mountShell } from "./shell.js";

mountShell({ depth: 0 });

const path = document.querySelector("#path");
const start = document.querySelector("#continue");
const reset = document.querySelector("#reset-progress");
const meter = document.querySelector("#meter");

function decorateHome() {
  const headings = [
    ["چه چیزهایی را خودت انجام می‌دهی", "book-open"],
    ["روش بازی", "flag"],
    ["نقشهٔ صفحه‌ها", "map"],
  ];
  for (const [text, name] of headings) {
    const heading = [...document.querySelectorAll("main h2")].find((node) => node.textContent.trim() === text);
    if (!heading || heading.querySelector(".icon")) continue;
    heading.classList.add("flex", "items-center", "gap-2");
    heading.prepend(icon(name, "icon icon-title"));
  }
  const marks = ["list-tree", "search", "gauge", "dices", "clipboard-check"];
  const list = document.querySelector("main ul");
  if (list) {
    list.classList.remove("list-disc", "pr-5");
    list.classList.add("icon-list");
    [...list.children].forEach((item, index) => {
      if (item.querySelector(".icon")) return;
      item.classList.add("icon-line");
      item.prepend(icon(marks[index] || "book-open"));
    });
  }
}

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
  const startLabel = ratio.done === 0 ? "شروع درس" : ratio.done === ratio.total ? "برو به جمع‌بندی" : `ادامه: ${resume.title}`;
  start.classList.add("inline-flex", "items-center", "gap-1");
  const startText = document.createElement("span");
  startText.textContent = startLabel;
  start.replaceChildren(startText, icon("chevron-left"));
  mountTex(startText);

  path.replaceChildren();
  let chapter = "";
  STAGES.forEach((stage, index) => {
    if (stage.chapter !== chapter) {
      chapter = stage.chapter;
      const heading = document.createElement("h3");
      heading.className = "mt-6 flex items-center gap-2 text-sm font-semibold text-pine";
      heading.append(icon(CHAPTER_ICONS[chapter] || "book-open"), document.createTextNode(chapter));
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
          <span class="stage-title font-semibold"></span>
          <span class="${badgeClass} shrink-0 rounded-full px-2 py-1 text-xs">${badge}</span>
        </span>
        <span class="mt-1 block text-sm leading-7 text-ink/70">${stage.blurb}</span>
      </span>`;
    card.querySelector(".stage-title").append(icon(STAGE_ICONS[stage.id] || "book-open"), document.createTextNode(stage.title));
    path.append(card);
  });
  mountTex(path);
}

paint();
window.addEventListener("bst-progress", paint);
reset?.addEventListener("click", () => {
  resetProgress();
  paint();
});

decorateHome();
mountTex(document.querySelector("main"));

document.querySelector("#makers").textContent = COURSE.makers;
document.querySelector("#professor").textContent = COURSE.professor;
document.querySelector("#course").textContent = COURSE.title;
document.querySelector("#school").textContent = COURSE.school;
