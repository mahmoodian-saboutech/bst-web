import { Link, useNavigate } from "react-router-dom";
import { GlassActionButton, GlassButton, GlassCard } from "@/components/liquid-glass";
import { useEffect } from "react";
import { COURSE, STAGES } from "@/lib/catalog.js";
import { CHAPTER_ICONS, STAGE_ICONS } from "@/lib/icons.js";
import { persianDigits } from "@/lib/progress.js";
import { prefetchRoute } from "@/lib/route-modules.js";
import { useLearnedRatio, useResumeStage, useStageClear, resetProgress } from "@/hooks/useProgress.js";
import { Icon } from "@/components/Icon.jsx";
import { MathText } from "@/components/Tex.jsx";
import { Shell } from "@/components/Shell.jsx";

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

      <dl className="mt-6 divide-y divide-white/40 overflow-hidden rounded-[28px] border border-white/50 bg-white/55 backdrop-blur-sm">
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

      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <Icon name="book-open" className="icon icon-title" />
          چه چیزهایی را خودت انجام می‌دهی
        </h2>
        <ul className="icon-list mt-3 space-y-2 leading-8">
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
            <li key={icon} className="icon-line">
              <Icon name={icon} />
              <MathText as="span">{text}</MathText>
            </li>
          ))}
        </ul>
      </section>

      <GlassCard live className="mt-8 w-full p-5">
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
        <ol className="mt-3 list-decimal space-y-2 pr-5 leading-8 text-ink/80">
          <li>هر صفحه را بخوان و تمرین همان صفحه را روی درخت انجام بده.</li>
          <li>اگر تمرین را بدون غلط تمام کنی، آن صفحه «یاد گرفته» می‌شود.</li>
          <li>«بعدی» همیشه در دسترس است. روی نقشه، صفحهٔ تمام‌شده «یاد گرفته» است و صفحهٔ ناتمام «باز».</li>
          <li>«قبلی» تو را به صفحهٔ قبل برمی‌گرداند تا تمرین ناتمام را دوباره انجام بدهی.</li>
        </ol>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <GlassActionButton
            material="tinted"
            size="lg"
            className="bg-pine text-white"
            pendingLabel="در حال رفتن"
            successLabel="رفتیم"
            resetAfter={600}
            onAction={async () => {
              navigate(resume.href);
            }}
          >
            {startLabel}
          </GlassActionButton>
          <GlassButton size="md" tint={0.35} onClick={() => resetProgress()}>
            پاک کردن پیشرفت
          </GlassButton>
        </div>
        <p className="mt-3 text-sm text-ink/70">
          {persianDigits(ratio.percent)}٪ مطالب را بدون خطا یاد گرفته‌ای؛ {persianDigits(ratio.done)} صفحه از{" "}
          {persianDigits(ratio.total)}.
        </p>
      </GlassCard>

      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <Icon name="map" className="icon icon-title" />
          نقشهٔ صفحه‌ها
        </h2>
        <div className="mt-2 grid gap-2">
          <StageMap />
        </div>
      </section>
    </Shell>
  );
}

function StageMap() {
  let chapter = "";
  const nodes = [];
  STAGES.forEach((stage, index) => {
    if (stage.chapter !== chapter) {
      chapter = stage.chapter;
      nodes.push(
        <h3 key={`ch-${chapter}`} className="mt-6 flex items-center gap-2 text-sm font-semibold text-pine">
          <Icon name={CHAPTER_ICONS[chapter] || "book-open"} />
          {chapter}
        </h3>,
      );
    }
    nodes.push(<StageCard key={stage.id} stage={stage} index={index} />);
  });
  return nodes;
}

function StageCard({ stage, index }) {
  const clear = useStageClear(stage);
  const badge = !stage.topic ? "آزاد" : clear ? "یاد گرفته" : "باز";
  const badgeClass = !stage.topic ? "status-new" : clear ? "status-ok" : "status-mid";
  return (
    <Link
      to={stage.href}
      onMouseEnter={() => prefetchRoute(stage.href)}
      onFocus={() => prefetchRoute(stage.href)}
      className="flex items-start gap-3 rounded-[24px] border border-white/50 bg-white/55 px-4 py-3 backdrop-blur-sm transition hover:border-pine/40"
    >
      <span className="mt-0.5 w-8 shrink-0 text-sm font-semibold text-ink/50">{index + 1}</span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-3">
          <span className="stage-title flex items-center gap-2 font-semibold">
            <Icon name={STAGE_ICONS[stage.id] || "book-open"} />
            <MathText as="span">{stage.title}</MathText>
          </span>
          <span className={`${badgeClass} shrink-0 rounded-full px-2 py-1 text-xs`}>{badge}</span>
        </span>
        <MathText as="span" className="mt-1 block text-sm leading-7 text-ink/70">
          {stage.blurb}
        </MathText>
      </span>
    </Link>
  );
}
