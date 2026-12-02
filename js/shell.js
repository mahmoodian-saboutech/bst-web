import { COURSE, TOPICS } from "./catalog.js";
import { hrefTo } from "./paths.js";

const LINKS = [
  { id: "home", title: "خانه", href: "index.html" },
  ...TOPICS.map((topic) => ({ id: topic.id, title: topic.title, href: topic.href })),
  { id: "playground", title: "آزمایشگاه", href: "lesson/playground.html" },
  { id: "quiz", title: "آزمون", href: "quiz.html" },
];

export function mountShell({ depth, active }) {
  const header = document.querySelector("#app-header");
  const footer = document.querySelector("#app-footer");
  if (header) header.replaceChildren(renderHeader(depth, active));
  if (footer) footer.replaceChildren(renderFooter());
}

function renderHeader(depth, active) {
  const bar = document.createElement("header");
  bar.className = "border-b border-line bg-[#142033] text-white";
  const inner = document.createElement("div");
  inner.className = "mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3";

  const row = document.createElement("div");
  row.className = "flex items-center justify-between gap-3";
  const brand = document.createElement("a");
  brand.href = hrefTo(depth, "index.html");
  brand.className = "text-sm font-semibold leading-6 text-white";
  brand.innerHTML = `${COURSE.topic}<span class="mt-0.5 block text-xs font-normal text-white/70">${COURSE.title}</span>`;
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "rounded-md border border-white/20 px-3 py-1 text-sm md:hidden";
  toggle.textContent = "فهرست درس";
  row.append(brand, toggle);

  const nav = document.createElement("nav");
  nav.className = "hidden gap-1 overflow-x-auto pb-1 md:flex";
  nav.setAttribute("aria-label", "بخش‌های درس");
  for (const link of LINKS) {
    const a = document.createElement("a");
    a.href = hrefTo(depth, link.href);
    const on = link.id === active;
    a.className = on
      ? "shrink-0 rounded-full bg-white px-3 py-1 text-sm font-medium text-[#142033]"
      : "shrink-0 rounded-full px-3 py-1 text-sm text-white/80 hover:bg-white/10 hover:text-white";
    a.textContent = link.title;
    if (on) a.setAttribute("aria-current", "page");
    nav.append(a);
  }
  toggle.addEventListener("click", () => {
    nav.classList.toggle("hidden");
    nav.classList.toggle("flex");
    nav.classList.toggle("flex-col");
  });
  inner.append(row, nav);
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
