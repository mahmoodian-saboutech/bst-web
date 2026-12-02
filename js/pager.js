import { STAGES } from "./catalog.js";
import { icon } from "./icons.js";
import { hrefTo } from "./paths.js";
import { learnedRatio, persianDigits, stageClear } from "./progress.js";
import { mountTex } from "./tex.js";

function fileName() {
  const name = location.pathname.split("/").pop() || "index.html";
  return name.split("?")[0] || "index.html";
}

export function currentStageIndex() {
  const file = fileName();
  if (!file || file === "index.html") return -1;
  return STAGES.findIndex((stage) => stage.href.endsWith(`/${file}`) || stage.href === file);
}

export function resumeStage() {
  return STAGES.find((stage) => stage.topic && !stageClear(stage)) || STAGES.find((stage) => stage.id === "quiz");
}

let pagerDepth = 0;
let pagerBound = false;

export function mountPager(depth) {
  pagerDepth = depth;
  drawPager();
  if (!pagerBound) {
    pagerBound = true;
    window.addEventListener("bst-progress", () => drawPager());
  }
}

function drawPager() {
  const depth = pagerDepth;
  const index = currentStageIndex();
  const here = STAGES[index] || null;
  const prev = index > 0 ? STAGES[index - 1] : index === 0 ? { href: "index.html" } : null;
  const next = index < 0 ? STAGES[0] : STAGES[index + 1] || null;
  const old = document.querySelector(".pager");
  if (old) old.remove();

  const bar = document.createElement("nav");
  bar.className = "pager";
  bar.setAttribute("aria-label", "حرکت بین صفحه‌ها");
  const inner = document.createElement("div");
  inner.className = "glass-bar pointer-events-auto mx-auto grid max-w-3xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-full px-3 py-2";

  inner.append(linkButton(depth, prev, prev ? "قبلی" : "قبلی", false));

  const mid = document.createElement("div");
  mid.className = "min-w-0 text-center";
  const count = document.createElement("p");
  count.className = "text-sm font-semibold";
  const ratio = learnedRatio();
  count.textContent = here
    ? `${persianDigits(index + 1)} از ${persianDigits(STAGES.length)} · ${persianDigits(ratio.percent)}٪`
    : `${persianDigits(ratio.percent)}٪ یاد گرفته`;
  const title = document.createElement("p");
  title.className = "truncate text-xs text-ink/70";
  title.textContent = here ? here.title : "شروع مسیر";
  mountTex(title);
  const state = document.createElement("p");
  state.className = "text-xs";
  if (!here || !here.topic) {
    state.textContent = here ? "هر وقت خواستی برو صفحهٔ بعد." : "از اینجا صفحه به صفحه جلو می‌روی.";
  } else if (stageClear(here)) {
    state.className = "text-xs text-pine";
    state.textContent = "این صفحه را بدون خطا بسته‌ای.";
  } else {
    state.className = "text-xs text-clay";
    state.textContent = "هنوز این صفحه ثبت نشده. بعدی باز است.";
  }
  mid.append(count, title, state);
  inner.append(mid);

  if (next) inner.append(linkButton(depth, next, index < 0 ? "شروع" : "بعدی", true));
  else inner.append(linkButton(depth, { href: "index.html" }, "نقشه", true));

  bar.append(inner);
  document.body.append(bar);
}

function linkButton(depth, stage, label, forward) {
  const href = stage ? hrefTo(depth, stage.href) : "";
  const node = document.createElement(stage ? "a" : "span");
  if (stage) node.href = href;
  else node.setAttribute("aria-disabled", "true");
  node.className = forward
    ? "pager-btn inline-flex items-center gap-1 bg-pine text-white"
    : "pager-btn inline-flex items-center gap-1 border border-line bg-white text-ink";
  const mark = icon(forward ? "chevron-left" : "chevron-right");
  if (forward) node.append(document.createTextNode(label), mark);
  else node.append(mark, document.createTextNode(label));
  return node;
}
