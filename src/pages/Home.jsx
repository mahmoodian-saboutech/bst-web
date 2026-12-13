import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassTabs,
} from "@/components/liquid-glass";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from "@/components/liquid-glass/glass-dialog";
import { GlassSearch } from "@/components/liquid-glass/glass-search";
import { GlassSlideToConfirm } from "@/components/liquid-glass/glass-slide-to-confirm";
import { toast } from "@/components/liquid-glass/glass-toast";
import { COURSE, STAGES } from "@/lib/catalog.js";
import { CHAPTER_ICONS, STAGE_ICONS } from "@/lib/icons.js";
import { persianDigits } from "@/lib/progress.js";
import { prefetchRoute } from "@/lib/route-modules.js";
import { useLearnedRatio, useProgressTick, useResumeStage, resetProgress } from "@/hooks/useProgress.js";
import { stageClear } from "@/lib/progress.js";
import { Icon } from "@/components/Icon.jsx";
import { MathText } from "@/components/Tex.jsx";
import { Shell } from "@/components/Shell.jsx";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia } from "@/components/ui/item";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const navigate = useNavigate();
  const ratio = useLearnedRatio();
  const resume = useResumeStage();
  const startLabel =
    ratio.done === 0
      ? "شروع درس"
      : ratio.done === ratio.total
        ? "برو به جمع‌بندی"
        : `ادامه: ${resume.title}`;

  useEffect(() => {
    if (resume?.href) prefetchRoute(resume.href);
    prefetchRoute("/lesson/why");
  }, [resume?.href]);

  return (
    <Shell title="درخت جست‌وجوی دودویی">
      <div className="flex items-center gap-4 py-4">
        <img
          src="img/aut-logo.svg"
          alt="نشان دانشگاه صنعتی امیرکبیر"
          className="logo-mark logo-mark-lg shrink-0"
        />
        <div>
          <p className="text-sm font-medium text-pine">{COURSE.school}</p>
          <h1 className="mt-2 text-3xl font-bold leading-snug">{COURSE.topic}</h1>
          <p className="mt-2 text-lg">درس {COURSE.title}</p>
        </div>
      </div>
      <p className="mt-4 leading-8">
        دنبال یک نام در دفترچه‌ای مرتب، لازم نیست همهٔ صفحه‌ها را ورق بزنی؛ هر مقایسه نصف باقی‌مانده را کنار
        می‌گذارد. درخت جست‌وجوی دودویی همین میان‌بر را برای داده می‌سازد. در این مسیر خودت روی درخت تصمیم
        می‌گیری: از کدام شاخه بروی، کلید تازه کجا بنشیند، و چرا اگر عددها را مرتب وارد کنی این میان‌بر به یک
        زنجیرهٔ کند تبدیل می‌شود. آخر کار هم یک درخت را با دست می‌سازی، هم می‌بینی چرا ورود تصادفی معمولاً درخت
        را کوتاه نگه می‌دارد.
      </p>

      <GlassCard tint={0.55} blur={6} className="mt-6 overflow-hidden p-0">
        <dl className="relative z-10 divide-y divide-white/40">
          {[
            ["سازندگان", COURSE.makers],
            ["استاد", COURSE.professor],
            ["درس", COURSE.title],
            ["دانشکده", COURSE.school],
          ].map(([dt, dd]) => (
            <div key={dt} className="grid gap-1 px-4 py-3 sm:grid-cols-[7rem_1fr]">
              <dt className="text-sm text-ink/60">{dt}</dt>
              <dd className="font-semibold">{dd}</dd>
            </div>
          ))}
        </dl>
      </GlassCard>

      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <Icon name="book-open" className="icon icon-title" />
          چه چیزهایی را خودت انجام می‌دهی
        </h2>
        <ItemGroup className="mt-3">
          {[
            ["list-tree", "تشخیص می‌دهی یک درخت، درخت جست‌وجو هست یا نه؛ حتی وقتی فقط یک نوه جایش غلط است."],
            ["search", "جست‌وجو، کمینه، بیشینه، درج و هر سه حالت حذف را قدم‌به‌قدم روی شکل تصمیم می‌گیری."],
            [
              "gauge",
              "می‌بینی چرا این عمل‌ها در بهترین حالت $\\Theta(\\lg n)$ و در بدترین حالت $\\Theta(n)$ اند، و چرا دادهٔ مرتب درخت را به یک زنجیره تبدیل می‌کند.",
            ],
            ["dices", "یک نمونهٔ تصادفی می‌سازی و بعد دلیل لگاریتمی بودن میانگین ارتفاع را چک می‌کنی."],
            [
              "clipboard-check",
              "چند کاربرد واقعی را می‌بینی: فرهنگ مرتب، فهرست یک بازه، و پیدا کردن کلید بعدی. بعد یک اسکلت ثابت را پر می‌کنی و آزمون کوتاه می‌گیری.",
            ],
          ].map(([icon, text]) => (
            <Item key={icon} variant="muted" className="items-start gap-3 rounded-2xl bg-white/70 px-4 py-3">
              <ItemMedia variant="icon" className="mt-1 text-pine">
                <Icon name={icon} />
              </ItemMedia>
              <ItemContent className="min-w-0">
                <ItemDescription className="line-clamp-none text-start text-base leading-8 text-ink">
                  <MathText as="span">{text}</MathText>
                </ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      </section>

      <GlassCard live className="mt-8 w-full p-5">
        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Icon name="flag" className="icon icon-title" />
              روش بازی
            </h2>
            <div
              className="progress-orb shrink-0"
              role="img"
              aria-label="درصد یادگیری"
              style={{ ["--p"]: String(ratio.percent) }}
            >
              <span>{persianDigits(ratio.percent)}٪</span>
            </div>
          </div>
          <Progress value={ratio.percent} locale="fa-IR" className="w-full max-w-sm">
            <ProgressLabel>پیشرفت درس</ProgressLabel>
            <ProgressValue />
          </Progress>
        </div>
        <Separator className="relative z-10 my-4 opacity-50" />
        <ol className="relative z-10 list-[persian] space-y-2 pr-5 leading-8 text-ink/80">
          <li>هر صفحه را بخوان و تمرین همان صفحه را روی درخت انجام بده.</li>
          <li>اگر تمرین را بدون غلط تمام کنی، آن صفحه «یاد گرفته» می‌شود.</li>
          <li>«بعدی» همیشه در دسترس است. روی نقشه، صفحهٔ تمام‌شده «یاد گرفته» است و صفحهٔ ناتمام «باز».</li>
          <li>«قبلی» تو را به صفحهٔ قبل برمی‌گرداند تا تمرین ناتمام را دوباره انجام بدهی.</li>
        </ol>
        <div className="relative z-10 mt-5 flex flex-wrap items-center gap-2">
          <GlassActionButton
            material="tinted"
            size="lg"
            className="bg-pine text-white"
            pendingLabel="در حال رفتن"
            successLabel="رفتیم"
            resetAfter={600}
            sweep={{
              colors: ["#0f766e", "#14b8a6", "#5eead4", "#ccfbf1"],
              change: () => navigate(resume.href),
            }}
            onAction={async () => {
              await prefetchRoute(resume.href);
            }}
          >
            {startLabel}
          </GlassActionButton>
          <GlassDialog>
            <GlassDialogTrigger size="md" tint={0.35}>
              پاک کردن پیشرفت
            </GlassDialogTrigger>
            <GlassDialogContent>
              <GlassDialogTitle>پاک کردن پیشرفت؟</GlassDialogTitle>
              <GlassDialogDescription>
                همهٔ صفحه‌های «یاد گرفته» و نتیجهٔ آزمون پاک می‌شود. برای تأیید، شیشه را تا انتها بکش.
              </GlassDialogDescription>
              <div className="mt-4">
                <GlassSlideToConfirm
                  size="md"
                  fillClassName="bg-pine text-white"
                  pendingLabel="در حال پاک کردن"
                  successLabel="پاک شد"
                  resetAfter={900}
                  onConfirm={async () => {
                    resetProgress();
                    toast.success("پیشرفت پاک شد");
                  }}
                >
                  بکش تا پیشرفت پاک شود
                </GlassSlideToConfirm>
              </div>
              <GlassDialogFooter>
                <GlassDialogClose>بستن</GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>
        </div>
        <p className="relative z-10 mt-3 text-sm text-ink/70">
          {persianDigits(ratio.percent)}٪ مطالب را بدون خطا یاد گرفته‌ای؛ {persianDigits(ratio.done)} صفحه از{" "}
          {persianDigits(ratio.total)}.
        </p>
      </GlassCard>

      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <Icon name="map" className="icon icon-title" />
          نقشهٔ صفحه‌ها
        </h2>
        <StageMap />
      </section>
    </Shell>
  );
}

function StageMap() {
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  const layers = useMemo(
    () => [
      {
        value: "stages",
        label: "صفحه‌ها",
        icon: <Icon name="map" />,
        items: STAGES.map((stage) => ({
          value: stage.href,
          label: stage.title,
          description: stage.blurb,
        })),
      },
      {
        value: "chapters",
        label: "فصل‌ها",
        icon: <Icon name="book-open" />,
        items: [...new Set(STAGES.map((stage) => stage.chapter))].map((chapter) => {
          const first = STAGES.find((stage) => stage.chapter === chapter);
          return {
            value: first?.href || "/",
            label: chapter,
            description: `شروع فصل ${chapter}`,
          };
        }),
      },
    ],
    [],
  );

  return (
    <div className="mt-3 grid gap-3">
      <GlassSearch
        label="جست‌وجوی صفحه"
        placeholder="جست‌وجوی صفحه یا فصل…"
        empty="چیزی پیدا نشد"
        layers={layers}
        className="w-full max-w-xl"
        onAction={(item) => {
          navigate(item.value);
        }}
      />
      <GlassTabs
        aria-label="فیلتر نقشه"
        size="md"
        value={filter}
        onValueChange={setFilter}
        options={[
          { value: "all", label: "همه" },
          { value: "open", label: "باز" },
          { value: "done", label: "یاد گرفته" },
        ]}
      />
      <StageList filter={filter} />
    </div>
  );
}

function StageList({ filter }) {
  useProgressTick();
  const rows = [];
  let lastChapter = null;
  STAGES.forEach((stage, index) => {
    const status = !stage.topic ? "free" : stageClear(stage) ? "done" : "open";
    if (filter === "open" && status !== "open") return;
    if (filter === "done" && status !== "done") return;
    if (stage.chapter !== lastChapter) {
      lastChapter = stage.chapter;
      rows.push(
        <h3 key={`ch-${stage.chapter}-${filter}`} className="mt-4 flex items-center gap-2 text-sm font-semibold text-pine first:mt-0">
          <Icon name={CHAPTER_ICONS[stage.chapter] || "book-open"} />
          {stage.chapter}
        </h3>,
      );
    }
    rows.push(<StageCard key={stage.id} stage={stage} index={index} status={status} />);
  });
  return <div className="grid gap-2">{rows}</div>;
}

function StageCard({ stage, index, status }) {
  const badge = status === "free" ? "آزاد" : status === "done" ? "یاد گرفته" : "باز";
  const badgeColor =
    status === "free" ? "bg-[#3291FF]" : status === "done" ? "bg-pine" : "bg-[#c2410c]";

  return (
    <GlassCard tint={0.5} blur={5} className="rounded-[24px] p-0 transition hover:opacity-95">
      <Link
        to={stage.href}
        onMouseEnter={() => prefetchRoute(stage.href)}
        onFocus={() => prefetchRoute(stage.href)}
        className="relative z-10 flex items-start gap-3 px-4 py-3"
      >
        <span className="mt-0.5 w-8 shrink-0 text-sm font-semibold text-ink/50">{persianDigits(index + 1)}</span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-3">
            <span className="stage-title flex items-center gap-2 font-semibold">
              <Icon name={STAGE_ICONS[stage.id] || "book-open"} />
              <MathText as="span">{stage.title}</MathText>
            </span>
            <span className="relative shrink-0">
              <GlassBadge className={`${badgeColor} w-[4.5rem]`}>{badge}</GlassBadge>
            </span>
          </span>
          <MathText as="span" className="mt-1 block text-sm leading-7 text-ink/70">
            {stage.blurb}
          </MathText>
        </span>
      </Link>
    </GlassCard>
  );
}
