import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { COURSE, STAGES } from "../lib/catalog.js";
import { STAGE_ICONS } from "../lib/icons.js";
import { askPrompt, pageMarkdownFromMain, writeClipboard } from "../lib/markdown.js";
import { persianDigits } from "../lib/progress.js";
import { useLearnedRatio, useStageClear } from "../hooks/useProgress.js";
import { Icon } from "./Icon.jsx";
import { MathText } from "./Tex.jsx";

const ASSISTANTS = [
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

export function currentStageIndex(pathname) {
  const path = pathname.replace(/\/$/, "") || "/";
  if (path === "/" || path === "") return -1;
  return STAGES.findIndex((stage) => stage.href === path);
}

export function Shell({ title, children, wide = false }) {
  const location = useLocation();
  const mainRef = useRef(null);
  const index = currentStageIndex(location.pathname);
  const here = STAGES[index] || null;
  const ratio = useLearnedRatio();
  const clear = useStageClear(here);
  const [copyLabel, setCopyLabel] = useState("کپی مارک‌داون");

  useEffect(() => {
    document.title = title || COURSE.topic;
  }, [title]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (!document.querySelector(".bg-float")) {
      const layer = document.createElement("div");
      layer.className = "bg-float";
      layer.setAttribute("aria-hidden", "true");
      layer.innerHTML =
        '<span class="float-orb float-orb-a"></span><span class="float-orb float-orb-b"></span><span class="float-orb float-orb-c"></span>';
      document.body.prepend(layer);
    }
  }, []);

  async function copyMarkdown() {
    const text = pageMarkdownFromMain(mainRef.current, title || COURSE.topic);
    const ok = await writeClipboard(text);
    setCopyLabel(ok ? "کپی شد" : "کپی نشد");
    window.setTimeout(() => setCopyLabel("کپی مارک‌داون"), 1400);
  }

  const step = here
    ? `${persianDigits(index + 1)}/${persianDigits(STAGES.length)} ${here.title}`
    : "نقشهٔ درس";
  const prev = index > 0 ? STAGES[index - 1] : index === 0 ? { href: "/", title: "نقشه" } : null;
  const next = index < 0 ? STAGES[0] : STAGES[index + 1] || null;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3">
        <div className="glass-bar pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
          <div className="page-tools">
            <details className="page-tools-ai">
              <summary className="page-tool page-tool-ai inline-flex items-center gap-1">
                <Icon name="bot" />
                پرسش از هوش مصنوعی
              </summary>
              <div className="page-tools-ai-panel">
                {ASSISTANTS.map(([label, base, logo, iran]) => (
                  <a
                    key={label}
                    href={base + encodeURIComponent(askPrompt(title || COURSE.topic, location.pathname))}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerDown={(event) => {
                      event.currentTarget.href =
                        base + encodeURIComponent(askPrompt(title || COURSE.topic, location.pathname));
                    }}
                  >
                    <img className="ai-logo" alt="" src={logo} />
                    {label}
                    {iran ? <span className="ai-badge">ایرانی</span> : null}
                  </a>
                ))}
              </div>
            </details>
            <button
              type="button"
              className="page-tool inline-flex items-center gap-1"
              onClick={copyMarkdown}
            >
              <Icon name="file-text" />
              {copyLabel}
            </button>
          </div>

          <Link
            to="/"
            className="flex min-w-0 flex-1 items-center gap-2 text-sm font-semibold leading-5 text-ink"
          >
            <img src="img/aut-logo.svg" alt="نشان دانشگاه صنعتی امیرکبیر" className="logo-mark" />
            <span className="min-w-0">
              {COURSE.topic}
              <span className="brand-step mt-0.5 block truncate text-xs font-normal text-ink/60">
                <MathText>{step}</MathText>
              </span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <span className="progress-pill" title="درصد صفحه‌هایی که بدون خطا یاد گرفته‌ای">
              {persianDigits(ratio.percent)}٪
            </span>
            <Link
              to="/"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/80 bg-white/40 px-3 py-1 text-sm text-ink"
            >
              <Icon name="map" />
              نقشه
            </Link>
          </div>
        </div>
      </header>

      <main
        ref={mainRef}
        className={`mx-auto px-4 ${wide ? "max-w-6xl py-4" : "max-w-3xl py-4"}`}
      >
        {children}
      </main>

      <footer className="mx-auto mt-16 max-w-3xl px-3">
        <div className="glass-panel grid gap-2 rounded-3xl px-5 py-5 text-sm leading-7 text-ink/80 sm:grid-cols-2">
          <p>
            <span className="font-semibold text-ink">سازندگان:</span> {COURSE.makers}
          </p>
          <p>
            <span className="font-semibold text-ink">استاد:</span> {COURSE.professor}
          </p>
          <p>
            <span className="font-semibold text-ink">درس:</span> {COURSE.title}
          </p>
          <p>{COURSE.school}</p>
        </div>
      </footer>

      <nav className="pager" aria-label="حرکت بین صفحه‌ها">
        <div className="glass-bar pointer-events-auto mx-auto grid max-w-3xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-full px-3 py-2">
          {prev ? (
            <Link
              to={prev.href}
              className="pager-btn inline-flex items-center gap-1 border border-line bg-white text-ink"
            >
              <Icon name="chevron-right" />
              قبلی
            </Link>
          ) : (
            <span className="pager-btn inline-flex items-center gap-1 border border-line bg-white text-ink" aria-disabled="true">
              <Icon name="chevron-right" />
              قبلی
            </span>
          )}
          <div className="min-w-0 text-center">
            <p className="text-sm font-semibold">
              {here
                ? `${persianDigits(index + 1)} از ${persianDigits(STAGES.length)} · ${persianDigits(ratio.percent)}٪`
                : `${persianDigits(ratio.percent)}٪ یاد گرفته`}
            </p>
            <p className="truncate text-xs text-ink/70">
              <MathText>{here ? here.title : "شروع مسیر"}</MathText>
            </p>
            <p
              className={
                !here || !here.topic
                  ? "text-xs"
                  : clear
                    ? "text-xs text-pine"
                    : "text-xs text-clay"
              }
            >
              {!here || !here.topic
                ? here
                  ? "هر وقت خواستی برو صفحهٔ بعد."
                  : "از اینجا صفحه به صفحه جلو می‌روی."
                : clear
                  ? "این صفحه را بدون خطا بسته‌ای."
                  : "هنوز این صفحه ثبت نشده. بعدی باز است."}
            </p>
          </div>
          {next ? (
            <Link to={next.href} className="pager-btn inline-flex items-center gap-1 bg-pine text-white">
              {index < 0 ? "شروع" : "بعدی"}
              <Icon name="chevron-left" />
            </Link>
          ) : (
            <Link to="/" className="pager-btn inline-flex items-center gap-1 bg-pine text-white">
              نقشه
              <Icon name="chevron-left" />
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}

export function PageTitle({ stageId, children }) {
  return (
    <h1 className="flex items-center gap-2 text-3xl font-bold">
      <Icon name={STAGE_ICONS[stageId] || "book-open"} className="icon icon-title" />
      {children}
    </h1>
  );
}
