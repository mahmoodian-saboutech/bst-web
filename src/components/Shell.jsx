import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { GlassButton } from "@/components/liquid-glass";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from "@/components/liquid-glass/glass-dropdown-menu";
import { COURSE, STAGES } from "@/lib/catalog.js";
import { STAGE_ICONS } from "@/lib/icons.js";
import { askPrompt, pageMarkdownFromMain, writeClipboard } from "@/lib/markdown.js";
import { persianDigits } from "@/lib/progress.js";
import { prefetchRoute } from "@/lib/route-modules.js";
import { useLearnedRatio, useStageClear } from "@/hooks/useProgress.js";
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
    const prevHref = index > 0 ? STAGES[index - 1]?.href : index === 0 ? "/" : null;
    const nextHref = index < 0 ? STAGES[0]?.href : STAGES[index + 1]?.href || "/";
    if (prevHref) prefetchRoute(prevHref);
    if (nextHref) prefetchRoute(nextHref);
  }, [index]);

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
  const prompt = askPrompt(title || COURSE.topic, location.pathname);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-2 pt-2 sm:px-3 sm:pt-3">
        <div className="top-bar pointer-events-auto mx-auto flex min-h-12 max-w-5xl items-center gap-1 rounded-[24px] border border-white/40 bg-white/35 px-1.5 py-1.5 backdrop-blur-md sm:h-14 sm:min-h-14 sm:gap-3 sm:rounded-[28px] sm:px-4 sm:py-0">
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">
            <GlassDropdownMenu>
              <GlassDropdownMenuTrigger
                aria-label="پرسش از هوش مصنوعی"
                className="top-bar-icon-btn !h-auto !min-h-0 !w-auto !px-1.5 !py-1 text-[10px] leading-none sm:!h-10 sm:!px-3 sm:!py-0 sm:text-sm"
              >
                <span className="top-bar-icon-stack inline-flex flex-col items-center gap-0.5 sm:flex-row sm:gap-1">
                  <Icon name="bot" />
                  <span className="top-bar-icon-label">
                    <span className="sm:hidden">پرسش</span>
                    <span className="hidden sm:inline">پرسش از هوش مصنوعی</span>
                  </span>
                </span>
              </GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent className="min-w-56">
                {ASSISTANTS.map(([label, base, logo, iran], i) => (
                  <div key={label}>
                    {i === 7 ? <GlassDropdownMenuSeparator /> : null}
                    <GlassDropdownMenuItem
                      onSelect={() => {
                        window.open(base + encodeURIComponent(prompt), "_blank", "noopener,noreferrer");
                      }}
                    >
                      <img className="ai-logo" alt="" src={logo} />
                      <span className="flex-1">{label.replace(/^پرسش از /, "")}</span>
                      {iran ? <span className="text-[10px] text-pine">ایرانی</span> : null}
                    </GlassDropdownMenuItem>
                  </div>
                ))}
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
            <GlassButton
              size="sm"
              tint={0.35}
              icon={<Icon name="file-text" />}
              iconPosition="start"
              aria-label={copyLabel}
              className="top-bar-icon-btn !h-auto !min-h-0 !w-auto !flex-col !gap-0.5 !px-1.5 !py-1 text-[10px] leading-none sm:!h-10 sm:!flex-row sm:!gap-2 sm:!px-5 sm:!py-0 sm:text-sm"
              onClick={copyMarkdown}
            >
              <span className="top-bar-icon-label">
                <span className="sm:hidden">{copyLabel === "کپی مارک‌داون" ? "کپی" : copyLabel}</span>
                <span className="hidden sm:inline">{copyLabel}</span>
              </span>
            </GlassButton>
          </div>

          <Link
            to="/"
            className="flex min-w-0 flex-1 items-center justify-center gap-2 text-sm font-semibold leading-5 text-ink sm:justify-start"
          >
            <img
              src="img/aut-logo.svg"
              alt="نشان دانشگاه صنعتی امیرکبیر"
              className="logo-mark hidden sm:block"
            />
            <span className="min-w-0 truncate text-center sm:text-start">
              <span className="block truncate text-xs sm:text-sm">{COURSE.topic}</span>
              <span className="brand-step mt-0.5 hidden truncate text-xs font-normal text-ink/60 sm:block">
                <MathText>{step}</MathText>
              </span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">
            <span
              className="inline-flex h-9 min-w-9 flex-col items-center justify-center rounded-full border border-white/50 bg-white/50 px-1.5 text-[10px] font-semibold leading-none tabular-nums sm:h-10 sm:min-w-12 sm:flex-row sm:px-3 sm:text-sm"
              title="درصد صفحه‌هایی که بدون خطا یاد گرفته‌ای"
            >
              <span>{persianDigits(ratio.percent)}٪</span>
              <span className="mt-0.5 font-medium text-ink/60 sm:hidden">پیشرفت</span>
            </span>
            <GlassButton
              asChild
              size="sm"
              tint={0.3}
              icon={<Icon name="map" />}
              iconPosition="start"
              className="top-bar-icon-btn !h-auto !min-h-0 !w-auto !flex-col !gap-0.5 !px-1.5 !py-1 text-[10px] leading-none sm:!h-10 sm:!flex-row sm:!gap-2 sm:!px-5 sm:!py-0 sm:text-sm"
            >
              <Link to="/" aria-label="نقشه">
                <span className="top-bar-icon-label">نقشه</span>
              </Link>
            </GlassButton>
          </div>
        </div>
      </header>

      <main ref={mainRef} className={`mx-auto px-4 ${wide ? "max-w-6xl py-4" : "max-w-3xl py-4"}`}>
        {children}
      </main>

      <footer className="mx-auto mt-16 max-w-3xl px-3">
        <div className="grid gap-2 rounded-[28px] border border-white/40 bg-white/40 px-5 py-5 text-sm leading-7 text-ink/80 backdrop-blur-md sm:grid-cols-2">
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
        <div className="pointer-events-auto mx-auto grid max-w-3xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-[28px] border border-white/40 bg-white/40 px-3 py-2 backdrop-blur-md">
          {prev ? (
            <GlassButton asChild size="md" tint={0.4} icon={<Icon name="chevron-right" />} iconPosition="start">
              <Link to={prev.href}>قبلی</Link>
            </GlassButton>
          ) : (
            <GlassButton size="md" tint={0.4} disabled icon={<Icon name="chevron-right" />} iconPosition="start">
              قبلی
            </GlassButton>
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
                  ? "pager-status text-xs"
                  : clear
                    ? "pager-status text-xs text-pine"
                    : "pager-status text-xs text-clay"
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
            <GlassButton
              asChild
              size="md"
              material="tinted"
              className="bg-pine text-white"
              icon={<Icon name="chevron-left" />}
            >
              <Link to={next.href}>{index < 0 ? "شروع" : "بعدی"}</Link>
            </GlassButton>
          ) : (
            <GlassButton
              asChild
              size="md"
              material="tinted"
              className="bg-pine text-white"
              icon={<Icon name="chevron-left" />}
            >
              <Link to="/">نقشه</Link>
            </GlassButton>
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
