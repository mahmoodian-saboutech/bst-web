import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { GlassButton, GlassCard, GlassCounter } from "@/components/liquid-glass";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from "@/components/liquid-glass/glass-dropdown-menu";
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from "@/components/liquid-glass/glass-menu";
import {
  GlassPopover,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from "@/components/liquid-glass/glass-popover";
import { sweepFrom, sweepPage } from "@/components/liquid-glass/glass-sweep";
import { COURSE, STAGES } from "@/lib/catalog.js";
import { STAGE_ICONS } from "@/lib/icons.js";
import { askPrompt, pageMarkdownFromMain, writeClipboard } from "@/lib/markdown.js";
import { persianDigits } from "@/lib/progress.js";
import { prefetchRoute } from "@/lib/route-modules.js";
import { useLearnedRatio, useStageClear } from "@/hooks/useProgress.js";
import { Badge } from "@/components/ui/badge";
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
  const navigate = useNavigate();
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

  function goWithSweep(event, href) {
    event.preventDefault();
    const target = event.currentTarget;
    const played = sweepPage({
      ...sweepFrom(target),
      colors: ["#0f766e", "#14b8a6", "#5eead4", "#ccfbf1"],
      work: () => prefetchRoute(href),
      change: () => navigate(href),
    });
    if (!played) navigate(href);
  }

  const step = here
    ? `${persianDigits(index + 1)}/${persianDigits(STAGES.length)} ${here.title}`
    : "نقشهٔ درس";
  const prev = index > 0 ? STAGES[index - 1] : index === 0 ? { href: "/", title: "نقشه" } : null;
  const next = index < 0 ? STAGES[0] : STAGES[index + 1] || null;
  const prompt = askPrompt(title || COURSE.topic, location.pathname);

  let chapter = "";
  const menuChapters = [];
  STAGES.forEach((stage) => {
    if (stage.chapter !== chapter) {
      chapter = stage.chapter;
      menuChapters.push({ chapter, stages: [] });
    }
    menuChapters[menuChapters.length - 1].stages.push(stage);
  });

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-2 pt-2 sm:px-3 sm:pt-3">
        <GlassCard
          tint={0.42}
          blur={8}
          live
          className="top-bar pointer-events-auto relative z-10 mx-auto flex min-h-12 max-w-5xl items-center gap-1 rounded-[24px] px-1.5 py-1.5 sm:h-14 sm:min-h-14 sm:gap-3 sm:rounded-[28px] sm:px-4 sm:py-0"
        >
          <div className="relative z-10 flex shrink-0 items-center gap-0.5 sm:gap-2">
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
                      {iran ? (
                        <Badge variant="secondary" className="bg-moss text-[10px] text-pine">
                          ایرانی
                        </Badge>
                      ) : null}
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
            className="relative z-10 flex min-w-0 flex-1 items-center justify-center gap-2 text-sm font-semibold leading-5 text-ink sm:justify-start"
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

          <div className="relative z-10 flex shrink-0 items-center gap-0.5 sm:gap-2">
            <GlassPopover>
              <GlassPopoverTrigger
                aria-label="درصد پیشرفت"
                className="!h-9 !min-w-9 !px-1.5 !text-[10px] sm:!h-10 sm:!min-w-12 sm:!px-3 sm:!text-sm"
              >
                <span className="inline-flex flex-col items-center leading-none sm:flex-row sm:gap-1">
                  <GlassCounter value={ratio.percent} follow locales="fa-IR" className="tabular-nums" />
                  <span className="mt-0.5 font-medium text-ink/60 sm:mt-0">٪</span>
                </span>
              </GlassPopoverTrigger>
              <GlassPopoverContent className="w-64">
                <GlassPopoverTitle>پیشرفت درس</GlassPopoverTitle>
                <GlassPopoverDescription>
                  درصد صفحه‌هایی که بدون خطا یاد گرفته‌ای: {persianDigits(ratio.done)} از{" "}
                  {persianDigits(ratio.total)}.
                </GlassPopoverDescription>
              </GlassPopoverContent>
            </GlassPopover>
            <GlassMenu>
              <GlassMenuTrigger
                aria-label="پرش به صفحه"
                className="top-bar-icon-btn !h-auto !min-h-0 !w-auto !flex-col !gap-0.5 !px-1.5 !py-1 text-[10px] leading-none sm:!h-10 sm:!flex-row sm:!gap-2 sm:!px-5 sm:!py-0 sm:text-sm"
              >
                <Icon name="map" />
                <span className="top-bar-icon-label">نقشه</span>
              </GlassMenuTrigger>
              <GlassMenuContent align="end" className="min-w-56 max-h-80 overflow-y-auto">
                <GlassMenuItem onSelect={() => navigate("/")}>نقشهٔ کامل</GlassMenuItem>
                <GlassMenuSeparator />
                {menuChapters.map((group) => (
                  <GlassMenuGroup key={group.chapter}>
                    <GlassMenuLabel>{group.chapter}</GlassMenuLabel>
                    {group.stages.map((stage) => (
                      <GlassMenuItem key={stage.id} onSelect={() => navigate(stage.href)}>
                        <MathText as="span">{stage.title}</MathText>
                      </GlassMenuItem>
                    ))}
                  </GlassMenuGroup>
                ))}
              </GlassMenuContent>
            </GlassMenu>
          </div>
        </GlassCard>
      </header>

      <main ref={mainRef} className={`mx-auto min-w-0 px-4 ${wide ? "max-w-6xl py-4" : "max-w-3xl py-4"}`}>
        {children}
      </main>

      <footer className="mx-auto mt-16 max-w-3xl px-3">
        <GlassCard tint={0.5} blur={8} className="grid gap-2 px-5 py-5 text-sm leading-7 text-ink/80 sm:grid-cols-2">
          <p className="relative z-10">
            <span className="font-semibold text-ink">سازندگان:</span> {COURSE.makers}
          </p>
          <p className="relative z-10">
            <span className="font-semibold text-ink">استاد:</span> {COURSE.professor}
          </p>
          <p className="relative z-10">
            <span className="font-semibold text-ink">درس:</span> {COURSE.title}
          </p>
          <p className="relative z-10">{COURSE.school}</p>
        </GlassCard>
      </footer>

      <nav className="pager" aria-label="حرکت بین صفحه‌ها">
        <GlassCard
          tint={0.48}
          blur={8}
          live
          className="pointer-events-auto relative z-10 mx-auto grid max-w-3xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2"
        >
          {prev ? (
            <GlassButton
              size="md"
              tint={0.4}
              icon={<Icon name="chevron-right" />}
              iconPosition="start"
              onClick={(event) => goWithSweep(event, prev.href)}
            >
              قبلی
            </GlassButton>
          ) : (
            <GlassButton size="md" tint={0.4} disabled icon={<Icon name="chevron-right" />} iconPosition="start">
              قبلی
            </GlassButton>
          )}
          <div className="relative z-10 min-w-0 text-center">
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
              size="md"
              material="tinted"
              className="bg-pine text-white"
              icon={<Icon name="chevron-left" />}
              onClick={(event) => goWithSweep(event, next.href)}
            >
              {index < 0 ? "شروع" : "بعدی"}
            </GlassButton>
          ) : (
            <GlassButton
              size="md"
              material="tinted"
              className="bg-pine text-white"
              icon={<Icon name="chevron-left" />}
              onClick={(event) => goWithSweep(event, "/")}
            >
              نقشه
            </GlassButton>
          )}
        </GlassCard>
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
