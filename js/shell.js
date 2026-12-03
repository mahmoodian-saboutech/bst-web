import { askPrompt, mountCode, pageMarkdown, writeClipboard } from "./code.js";
import { COURSE, STAGES } from "./catalog.js";
import { icon, STAGE_ICONS } from "./icons.js";
import { currentStageIndex, mountPager } from "./pager.js";
import { hrefTo } from "./paths.js";
import { learnedRatio, persianDigits } from "./progress.js";
import { mountTex } from "./tex.js";

export function mountShell({ depth }) {
  const header = document.querySelector("#app-header");
  const footer = document.querySelector("#app-footer");
  const paintHeader = () => {
    if (header) header.replaceChildren(renderHeader(depth));
  };
  paintHeader();
  if (footer) footer.replaceChildren(renderFooter());
  mountPager(depth);
  mountBackdrop();
  mountIcon(depth);
  mountCode();
  decorateTitle();
  window.addEventListener("bst-progress", paintHeader);
}

function renderHeader(depth) {
  const index = currentStageIndex();
  const here = STAGES[index] || null;
  const bar = document.createElement("header");
  bar.className = "pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3";
  const inner = document.createElement("div");
  inner.className = "glass-bar pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5";

  const brand = document.createElement("a");
  brand.href = hrefTo(depth, "index.html");
  const step = here ? `${index + 1}/${STAGES.length} ${here.title}` : "نقشهٔ درس";

  const logo = document.createElement("img");
  logo.src = hrefTo(depth, "img/aut-logo.svg");
  logo.alt = "نشان دانشگاه صنعتی امیرکبیر";
  logo.className = "logo-mark";
  const label = document.createElement("span");
  label.className = "min-w-0";
  label.append(document.createTextNode(COURSE.topic));
  const stepEl = document.createElement("span");
  stepEl.className = "brand-step mt-0.5 block truncate text-xs font-normal text-ink/60";
  stepEl.textContent = step;
  label.append(stepEl);
  mountTex(stepEl);
  brand.className = "flex min-w-0 flex-1 items-center gap-2 text-sm font-semibold leading-5 text-ink";
  brand.append(logo, label);

  const map = document.createElement("a");
  map.href = hrefTo(depth, "index.html");
  map.className = "inline-flex shrink-0 items-center gap-1 rounded-full border border-white/80 bg-white/40 px-3 py-1 text-sm text-ink";
  map.append(icon("map"), document.createTextNode("نقشه"));

  const ratio = learnedRatio();
  const pill = document.createElement("span");
  pill.className = "progress-pill";
  pill.textContent = `${persianDigits(ratio.percent)}٪`;
  pill.title = "درصد صفحه‌هایی که بدون خطا یاد گرفته‌ای";

  const side = document.createElement("div");
  side.className = "flex shrink-0 items-center gap-2";
  side.append(pill, map);

  inner.append(renderPageTools(depth), brand, side);
  bar.append(inner);
  return bar;
}

function decorateTitle() {
  const h1 = document.querySelector("main h1");
  if (!h1 || h1.querySelector(".icon")) return;
  const stage = STAGES[currentStageIndex()];
  const name = stage ? STAGE_ICONS[stage.id] : "book-open";
  h1.classList.add("flex", "items-center", "gap-2");
  h1.prepend(icon(name, "icon icon-title"));
}

function mountIcon(depth) {
  if (document.querySelector("link[rel='icon']")) return;
  const link = document.createElement("link");
  link.rel = "icon";
  link.type = "image/svg+xml";
  link.href = hrefTo(depth, "favicon.svg");
  document.head.append(link);
}

function mountBackdrop() {
  if (document.querySelector(".bg-float")) return;
  const layer = document.createElement("div");
  layer.className = "bg-float";
  layer.setAttribute("aria-hidden", "true");
  layer.innerHTML = `<span class="float-orb float-orb-a"></span><span class="float-orb float-orb-b"></span><span class="float-orb float-orb-c"></span>`;
  document.body.prepend(layer);
}

function renderPageTools(depth) {
  const tools = document.createElement("div");
  tools.className = "page-tools";

  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "page-tool inline-flex items-center gap-1";
  copy.append(icon("file-text"), document.createTextNode("کپی مارک‌داون"));
  copy.addEventListener("click", async () => {
    const ok = await writeClipboard(pageMarkdown());
    copy.replaceChildren(icon("file-text"), document.createTextNode(ok ? "کپی شد" : "کپی نشد"));
    window.setTimeout(() => {
      copy.replaceChildren(icon("file-text"), document.createTextNode("کپی مارک‌داون"));
    }, 1400);
  });

  const menu = document.createElement("details");
  menu.className = "page-tools-ai";
  const summary = document.createElement("summary");
  summary.className = "page-tool page-tool-ai inline-flex items-center gap-1";
  summary.append(icon("bot"), document.createTextNode("پرسش از هوش مصنوعی"));
  const panel = document.createElement("div");
  panel.className = "page-tools-ai-panel";
  const assistants = [
    ["پرسش از ChatGPT", "https://chatgpt.com/?q=", "img/ai/chatgpt.svg"],
    ["پرسش از Claude", "https://claude.ai/new?q=", "img/ai/claude.svg"],
    ["پرسش از Gemini", "https://gemini.google.com/app?q=", "img/ai/gemini.svg"],
    ["پرسش از Grok", "https://grok.com/?q=", "img/ai/grok.svg"],
    ["پرسش از Copilot", "https://copilot.microsoft.com/?q=", "img/ai/copilot.svg"],
    ["پرسش از Perplexity", "https://www.perplexity.ai/search?q=", "img/ai/perplexity.svg"],
    ["پرسش از DeepSeek", "https://chat.deepseek.com/?q=", "img/ai/deepseek.svg"],
    ["پرسش از AvalAI", "https://chat.avalai.ir/chat?prompt=", "img/ai/avalai.svg", true],
    ["پرسش از GapGPT", "https://gapgpt.app/chat/?prompt=", "img/ai/gapgpt.svg", true],
  ];
  for (const [label, base, logo, iran] of assistants) {
    const link = document.createElement("a");
    const fill = () => {
      link.href = base + encodeURIComponent(askPrompt());
    };
    fill();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const mark = document.createElement("img");
    mark.className = "ai-logo";
    mark.alt = "";
    mark.src = hrefTo(depth, logo);
    link.append(mark, document.createTextNode(label));
    if (iran) {
      const badge = document.createElement("span");
      badge.className = "ai-badge";
      badge.textContent = "ایرانی";
      link.append(badge);
    }
    link.addEventListener("pointerdown", fill);
    panel.append(link);
  }
  menu.append(summary, panel);
  tools.append(menu, copy);
  return tools;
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
