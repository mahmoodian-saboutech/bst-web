import { COURSE, STAGES } from "./catalog.js";
import { currentStageIndex, mountPager } from "./pager.js";
import { hrefTo } from "./paths.js";

export function mountShell({ depth }) {
  const header = document.querySelector("#app-header");
  const footer = document.querySelector("#app-footer");
  if (header) header.replaceChildren(renderHeader(depth));
  if (footer) footer.replaceChildren(renderFooter());
  mountPager(depth);
}

function renderHeader(depth) {
  const index = currentStageIndex();
  const here = STAGES[index] || null;
  const bar = document.createElement("header");
  bar.className = "border-b border-line bg-[#142033] text-white";
  const inner = document.createElement("div");
  inner.className = "mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3";

  const brand = document.createElement("a");
  brand.href = hrefTo(depth, "index.html");
  brand.className = "min-w-0 text-sm font-semibold leading-6 text-white";
  const step = here ? `${index + 1}/${STAGES.length} ${here.title}` : "نقشهٔ درس";
  brand.innerHTML = `${COURSE.topic}<span class="mt-0.5 block truncate text-xs font-normal text-white/70">${step}</span>`;

  const map = document.createElement("a");
  map.href = hrefTo(depth, "index.html");
  map.className = "shrink-0 rounded-full border border-white/25 px-3 py-1 text-sm text-white";
  map.textContent = "نقشه";

  inner.append(brand, map);
  bar.append(inner);
  return bar;
}

function renderFooter() {
  const foot = document.createElement("footer");
  foot.className = "mt-16 border-t border-line bg-white/70";
  foot.innerHTML = `
    <div class="mx-auto grid max-w-6xl gap-2 px-4 py-6 text-sm leading-7 text-ink/80 sm:grid-cols-2">
      <p><span class="font-semibold text-ink">سازندگان:</span> ${COURSE.makers}</p>
      <p><span class="font-semibold text-ink">استاد:</span> ${COURSE.professor}</p>
      <p><span class="font-semibold text-ink">درس:</span> ${COURSE.title}</p>
      <p>${COURSE.school}</p>
    </div>`;
  return foot;
}
