const SITE = "https://mahmoodian-saboutech.github.io/bst-web/";

export function pageUrl(pathname) {
  const clean = (pathname || "/").replace(/\/$/, "") || "/";
  if (clean === "/" || clean === "") return SITE;
  const file = clean.startsWith("/") ? clean.slice(1) : clean;
  return SITE + file + (file.includes(".") ? "" : ".html");
}

export function askPrompt(title, pathname) {
  const url = pageUrl(pathname);
  const here =
    title && title !== "درخت جست‌وجوی دودویی" ? `«${title}»` : "درخت جست‌وجوی دودویی";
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

export function pageMarkdownFromMain(main, title) {
  const chunks = [];
  if (main) {
    for (const child of main.children) collectMarkdown(child, chunks);
  }
  if (!chunks.some((line) => line.startsWith("# "))) chunks.unshift(`# ${title}`, "");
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
