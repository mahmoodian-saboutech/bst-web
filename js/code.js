const HLJS_CSS = "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.10.0/styles/vs2015.min.css";
const HLJS_JS = "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.10.0/highlight.min.js";

export function mountCode() {
  if (!document.querySelector("link[data-code-font]")) {
    const font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap";
    font.dataset.codeFont = "1";
    document.head.append(font);
  }
  if (!document.querySelector("link[data-hljs]")) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = HLJS_CSS;
    link.dataset.hljs = "1";
    document.head.append(link);
  }
  dressCodeBlocks();
  if (window.hljs) {
    paintCode();
    return;
  }
  if (document.querySelector("script[data-hljs]")) return;
  const script = document.createElement("script");
  script.src = HLJS_JS;
  script.dataset.hljs = "1";
  script.onload = () => paintCode();
  document.head.append(script);
}

function dressCodeBlocks() {
  for (const pre of document.querySelectorAll("pre")) {
    if (pre.closest(".code-block")) continue;
    const code = pre.querySelector("code") || pre;
    code.classList.add("language-python");
    const block = document.createElement("div");
    block.className = "code-block";
    const bar = document.createElement("div");
    bar.className = "code-toolbar";
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "code-copy";
    copy.textContent = "کپی";
    copy.addEventListener("click", async () => {
      const ok = await writeClipboard(code.innerText.replace(/\n$/, ""));
      copy.textContent = ok ? "کپی شد" : "کپی نشد";
      window.setTimeout(() => {
        copy.textContent = "کپی";
      }, 1400);
    });
    const lang = document.createElement("span");
    lang.className = "code-lang";
    lang.textContent = "Python";
    bar.append(copy, lang);
    pre.parentNode.insertBefore(block, pre);
    block.append(bar, pre);
    const details = block.closest("details");
    details?.addEventListener("toggle", () => {
      if (details.open) block.scrollIntoView({ block: "start" });
    });
  }
}

function paintCode() {
  if (!window.hljs) return;
  for (const code of document.querySelectorAll(".code-block code")) {
    window.hljs.highlightElement(code);
  }
}

export function pageMarkdown() {
  const main = document.querySelector("main");
  const chunks = [];
  if (main) {
    for (const child of main.children) collectMarkdown(child, chunks);
  }
  if (!chunks.some((line) => line.startsWith("# "))) chunks.unshift(`# ${document.title}`, "");
  return `${chunks.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`;
}

function collectMarkdown(el, chunks) {
  if (!el || el.nodeType !== 1) return;
  if (el.matches(".page-tools, .pager, footer")) return;
  if (el.matches("h1")) chunks.push(`# ${plain(el)}`, "");
  else if (el.matches("h2")) chunks.push(`## ${plain(el)}`, "");
  else if (el.matches("h3")) chunks.push(`### ${plain(el)}`, "");
  else if (el.matches("p")) {
    const text = plain(el);
    if (text) chunks.push(text, "");
  } else if (el.matches("li")) {
    const text = plain(el);
    if (text) chunks.push(`- ${text}`);
  } else if (el.matches("pre")) {
    const code = el.querySelector("code") || el;
    chunks.push("```python", code.innerText.replace(/\n$/, ""), "```", "");
  } else if (el.matches("details")) {
    const summary = el.querySelector("summary");
    if (summary) chunks.push(`## ${plain(summary)}`, "");
    for (const pre of el.querySelectorAll("pre")) collectMarkdown(pre, chunks);
  } else if (el.matches("ul, ol")) {
    for (const item of el.querySelectorAll(":scope > li")) collectMarkdown(item, chunks);
    chunks.push("");
  } else {
    for (const child of el.children) collectMarkdown(child, chunks);
  }
}

function plain(el) {
  const clone = el.cloneNode(true);
  clone.querySelectorAll(".icon").forEach((node) => node.remove());
  clone.querySelectorAll("[data-tex]").forEach((node) => {
    node.replaceWith(document.createTextNode(`$${node.dataset.tex}$`));
  });
  return (clone.innerText || "").replace(/\s+/g, " ").trim();
}

const SITE = "https://mahmoodian-saboutech.github.io/bst-web/";

export function pageUrl() {
  const path = location.pathname || "";
  const match = path.match(/(lesson\/[^/]+\.html|quiz\.html|index\.html)$/);
  const file = match ? match[1] : "";
  if (!file || file === "index.html") return SITE;
  return SITE + file;
}

export function askPrompt() {
  const url = pageUrl();
  const here = document.title && document.title !== "درخت جست‌وجوی دودویی" ? `«${document.title}»` : "درخت جست‌وجوی دودویی";
  return `تو دستیار آموزشی درس داده‌ساختارها و الگوریتم در دانشکدهٔ مهندسی کامپیوتر دانشگاه صنعتی امیرکبیر هستی. با استفاده از این صفحهٔ درس ${here}، مفهوم را توضیح بده و به دانشجو در فهم مطلب و حل تمرین کمک کن: ${url} اگر به محتوای این صفحه دسترسی پیدا نکردی، از دانشجو بخواه در همان صفحه روی «کپی مارک‌داون» کلیک کند و متن مارک‌داون صفحه را برایت بفرستد.`;
}

export async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.append(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}
