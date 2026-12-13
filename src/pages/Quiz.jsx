import { useState } from "react";
import { Link } from "react-router-dom";
import { GlassBadge, GlassButton, GlassCard } from "@/components/liquid-glass";
import { toast } from "@/components/liquid-glass/glass-toast";
import { FeedbackNote } from "@/components/FeedbackNote.jsx";
import { Badge } from "@/components/ui/badge";
import { TOPICS } from "@/lib/catalog.js";
import { clearQuiz, recordQuiz } from "@/lib/progress.js";
import { QUESTIONS } from "@/lib/quiz-data.js";
import { useQuizReport } from "@/hooks/useProgress.js";
import { MathText } from "@/components/Tex.jsx";
import { PageTitle, Shell } from "@/components/Shell.jsx";

function topicTitle(id) {
  return TOPICS.find((topic) => topic.id === id)?.title || id;
}

function topicHref(id) {
  return TOPICS.find((topic) => topic.id === id)?.href || "/";
}

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [locked, setLocked] = useState(false);
  const [picked, setPicked] = useState(null);
  const [finished, setFinished] = useState(false);
  const report = useQuizReport();

  const question = QUESTIONS[index];

  function answer(choiceId) {
    if (locked) return;
    setLocked(true);
    setPicked(choiceId);
    const correct = choiceId === question.answer;
    recordQuiz(question.id, { topic: question.topic, correct });
    if (correct) toast.success("درست");
    else toast("نادرست");
  }

  function next() {
    if (index >= QUESTIONS.length - 1) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setLocked(false);
    setPicked(null);
  }

  function retry() {
    clearQuiz();
    setIndex(0);
    setLocked(false);
    setPicked(null);
    setFinished(false);
  }

  if (finished) {
    const groups = {};
    for (const q of QUESTIONS) {
      groups[q.topic] = groups[q.topic] || { total: 0, correct: 0, wrong: [] };
      groups[q.topic].total += 1;
      const row = report.quiz[q.id];
      if (row?.correct) groups[q.topic].correct += 1;
      else groups[q.topic].wrong.push(q.prompt);
    }
    return (
      <Shell title="آزمون درخت جست‌وجو">
        <PageTitle stageId="quiz">جمع‌بندی</PageTitle>
        <section className="mt-6">
          <h2 className="text-xl font-bold">نتیجه به تفکیک موضوع</h2>
          <div className="mt-4 grid gap-3">
            {Object.entries(groups).map(([topic, row]) => {
              const learned = row.wrong.length === 0;
              return (
                <GlassCard key={topic} tint={0.55} blur={6} className="min-w-0 p-4">
                  <div className="relative z-10 flex min-w-0 items-center justify-between gap-3">
                    <Link className="min-w-0 font-semibold wrap-break-word hover:text-pine" to={topicHref(topic)}>
                      {topicTitle(topic)}
                    </Link>
                    <span className="relative shrink-0">
                      <GlassBadge className={learned ? "w-[4.5rem] bg-pine" : "w-[5.5rem] bg-[#c2410c]"}>
                        {learned ? "یاد گرفته" : "مرور"}
                      </GlassBadge>
                    </span>
                  </div>
                  <p className="relative z-10 mt-2 text-sm leading-7">
                    {row.correct} از {row.total} درست.
                  </p>
                  {row.wrong.length ? (
                    <ul className="relative z-10 mt-2 list-disc pr-5 text-sm leading-7 text-destructive">
                      {row.wrong.map((text) => (
                        <li key={text}>
                          <MathText as="span">{text}</MathText>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </GlassCard>
              );
            })}
          </div>
          <GlassButton type="button" size="md" tint={0.4} className="mt-4" onClick={retry}>
            آزمون را از نو شروع کن
          </GlassButton>
        </section>
      </Shell>
    );
  }

  const correct = picked === question.answer;

  return (
    <Shell title="آزمون درخت جست‌وجو">
      <PageTitle stageId="quiz">جمع‌بندی</PageTitle>
      <p className="mt-3 leading-8">
        صفحهٔ آخر مسیر است. هر پاسخ بلافاصله توضیح دارد و موضوعی که غلط باشد به همان صفحهٔ درس پیوند می‌خورد.
      </p>
      <GlassCard tint={0.55} blur={6} className="mt-6 p-5">
        <div className="relative z-10 flex flex-wrap items-center gap-2">
          <Badge variant="secondary">
            سؤال {index + 1} از {QUESTIONS.length}
          </Badge>
          <Badge variant="outline">{topicTitle(question.topic)}</Badge>
        </div>
        <h2 className="relative z-10 mt-2 text-lg font-semibold leading-8">
          <MathText as="span">{question.prompt}</MathText>
        </h2>
        <div className="relative z-10 mt-4 grid min-w-0 gap-2">
          {question.choices.map((choice) => {
            // GlassButton defaults to whitespace-nowrap + shrink-0 + fixed height; long
            // Persian choices then force horizontal page overflow on phones.
            const choiceLayout =
              "h-auto! min-h-12 min-w-0 w-full shrink! justify-start whitespace-normal! rounded-3xl! px-5 py-3 text-start leading-7";
            const choiceTone =
              locked && choice.id === question.answer
                ? "bg-moss text-pine"
                : locked && choice.id === picked
                  ? "bg-orange-50 text-clay"
                  : "";
            return (
              <GlassButton
                key={choice.id}
                type="button"
                size="lg"
                tint={choice.id === question.answer && locked ? 0.2 : 0.45}
                material={locked && choice.id === question.answer ? "tinted" : "clear"}
                className={`${choiceLayout} ${choiceTone}`.trim()}
                onClick={() => answer(choice.id)}
                disabled={locked}
              >
                <MathText as="span" className="min-w-0 text-start wrap-break-word">
                  {choice.label}
                </MathText>
              </GlassButton>
            );
          })}
        </div>
        {locked ? (
          <>
            <div className="relative z-10">
              <FeedbackNote tone={correct ? "ok" : "bad"}>
                {correct ? "درست. " : "نادرست. "}
                <MathText as="span">{question.why}</MathText>
              </FeedbackNote>
            </div>
            <GlassButton
              type="button"
              size="md"
              material="tinted"
              className="relative z-10 mt-4 bg-pine text-white"
              onClick={next}
            >
              {index === QUESTIONS.length - 1 ? "نتیجه" : "بعدی"}
            </GlassButton>
          </>
        ) : null}
      </GlassCard>
    </Shell>
  );
}
