import { COURSE, STAGES } from "./catalog.js";
import { currentStageIndex, mountPager } from "./pager.js";
import { hrefTo } from "./paths.js";
import { learnedRatio, persianDigits } from "./progress.js";

export function mountShell({ depth }) {
  const header = document.querySelector("#app-header");
  const footer = document.querySelector("#app-footer");
  const paintHeader = () => {
    if (header) header.replaceChildren(renderHeader(depth));
  };
  paintHeader();
  if (footer) footer.replaceChildren(renderFooter());
  mountPager(depth);
  window.addEventListener("bst-progress", paintHeader);
}

function renderHeader(depth) {
  const index = currentStageIndex();
  const here = STAGES[index] || null;
  const bar = document.createElement("header");
  bar.className = "pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3";
  const inner = document.createElement("div");
  inner.className = "glass-bar pointer-events-auto mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-full px-4 py-2.5";

  const brand = document.createElement("a");
  brand.href = hrefTo(depth, "index.html");
  const step = here ? `${index + 1}/${STAGES.length} ${here.title}` : "نقشهٔ درس";

  const logo = document.createElement("img");
  logo.src = hrefTo(depth, "img/aut-logo.svg");
  logo.alt = "نشان دانشگاه صنعتی امیرکبیر";
  logo.className = "logo-mark";
  const label = document.createElement("span");
  label.className = "min-w-0";
  label.innerHTML = `${COURSE.topic}<span class="mt-0.5 block truncate text-xs font-normal text-ink/60">${step}</span>`;
  brand.className = "flex min-w-0 items-center gap-2 text-sm font-semibold leading-5 text-ink";
  brand.append(logo, label);

  const map = document.createElement("a");
  map.href = hrefTo(depth, "index.html");
  map.className = "shrink-0 rounded-full border border-white/80 bg-white/40 px-3 py-1 text-sm text-ink";
  map.textContent = "نقشه";

  const ratio = learnedRatio();
  const pill = document.createElement("span");
  pill.className = "progress-pill";
  pill.textContent = `${persianDigits(ratio.percent)}٪`;
  pill.title = "درصد صفحه‌هایی که بدون خطا یاد گرفته‌ای";

  const side = document.createElement("div");
  side.className = "flex shrink-0 items-center gap-2";
  side.append(pill, map);

  inner.append(brand, side);
  bar.append(inner);
  return bar;
}

function renderFooter() {
  const foot = document.createElement("footer");
  foot.className = "mx-auto mt-16 max-w-3xl px-3";
  foot.innerHTML = `
    <div class="glass-panel grid gap-2 rounded-3xl px-5 py-5 text-sm leading-7 text-ink/80 sm:grid-cols-2">
      <p><span class="font-semibold text-ink">سازندگان:</span> ${COURSE.makers}</p>
      <p><span class="font-semibold text-ink">استاد:</span> ${COURSE.professor}</p>
      <p><span class="font-semibold text-ink">درس:</span> ${COURSE.title}</p>
      <p>${COURSE.school}</p>
    </div>`;
  return foot;
}
