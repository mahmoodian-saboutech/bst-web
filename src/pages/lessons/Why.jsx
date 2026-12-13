import { useRef, useState } from "react";
import { GlassButton, GlassCard } from "@/components/liquid-glass";
import { FeedbackNote } from "@/components/FeedbackNote.jsx";
import { BST } from "@/lib/bst.js";
import { recordTask } from "@/lib/progress.js";
import { PageTitle, Shell } from "@/components/Shell.jsx";
import { Stmt } from "@/components/Stmt.jsx";
import { Tex } from "@/components/Tex.jsx";
import { TreeView } from "@/components/TreeView.jsx";

const tree = BST.fromKeys([8, 3, 10]);
const steps = [
  {
    prompt: "کلید ۷ را می‌خواهی. ۷ از ریشهٔ ۸ کوچک‌تر است. کدام زیردرخت را باز می‌کنی؟",
    expect: "left",
    ok: "درست است. ۷ از کلید ۸ کوچک‌تر است، پس فقط زیردرخت چپ باز می‌شود و همهٔ کلیدهای سمت راست، از جمله ۱۰، کنار می‌روند.",
    bad: "سمت راست از ۸ بزرگ‌تر است. ۷ آنجا نیست.",
  },
  {
    prompt: "حالا روی ۳ ایستاده‌ای. ۷ از ۳ بزرگ‌تر است. قدم بعد چیست؟",
    expect: "right",
    ok: "فرزند راست ۳ تهی است. کلیدهای بزرگ‌تر از ۳ فقط آنجا می‌توانستند باشند، پس ۷ در درخت نیست. دو مقایسه به‌جای دیدن همهٔ گره‌ها کافی بود.",
    bad: "۷ از ۳ کوچک‌تر نیست. برگشت به چپ، کلیدهای حتی کوچک‌تر را می‌بیند.",
  },
];

export default function Why() {
  const [step, setStep] = useState(0);
  const mistakesRef = useRef(0);
  const [note, setNote] = useState("");
  const [tone, setTone] = useState("ok");
  const [done, setDone] = useState(false);
  const [locked, setLocked] = useState(false);

  const root = tree.root;
  const current = step === 0 ? root.id : root.left.id;
  const pathIds = step === 0 ? [root.id] : [root.id, root.left.id];

  function choose(id) {
    if (done || locked) return;
    const frame = steps[step];
    if (id !== frame.expect) {
      mistakesRef.current += 1;
      setTone("bad");
      setNote(frame.bad);
      setLocked(true);
      window.setTimeout(() => setLocked(false), 700);
      return;
    }
    setTone("ok");
    setNote(frame.ok);
    if (step + 1 < steps.length) {
      setLocked(true);
      window.setTimeout(() => {
        setStep((s) => s + 1);
        setLocked(false);
      }, 500);
      return;
    }
    setDone(true);
    const finalMistakes = mistakesRef.current;
    recordTask("definition", "why-step", { passed: true, mistakes: finalMistakes });
    setNote(
      frame.ok +
        (finalMistakes === 0
          ? " این صفحه ثبت شد."
          : " یک بار بدون خطا تکرار کن تا صفحه ثبت شود."),
    );
  }

  return (
    <Shell title="لازم نیست همه را ببینی">
      <PageTitle stageId="why">لازم نیست همه را ببینی</PageTitle>
      <p className="mt-3 leading-7">
        در فهرست نامرتب ممکن است همهٔ خانه‌ها را ببینی. در درخت جست‌وجو هر مقایسه یک زیردرخت را کاملاً کنار
        می‌گذارد.
      </p>
      <GlassCard tint={0.55} blur={6} className="relative z-20 mt-4 p-4">
        <p className="relative z-10 font-semibold leading-7">{done ? "تمام شد." : steps[step].prompt}</p>
        {!done ? (
          <div className="relative z-10 mt-3 flex flex-wrap gap-2">
            {[
              ["left", "زیردرخت چپ"],
              ["right", "زیردرخت راست"],
            ].map(([id, label]) => (
              <GlassButton
                key={id}
                type="button"
                size="md"
                tint={0.4}
                disabled={locked}
                onClick={() => choose(id)}
              >
                {label}
              </GlassButton>
            ))}
          </div>
        ) : null}
        <div className="relative z-10">
          <FeedbackNote tone={tone === "ok" || done ? "ok" : "bad"}>{note}</FeedbackNote>
        </div>
      </GlassCard>
      <TreeView root={root} compact currentId={current} pathIds={pathIds} />
      <Stmt kind="گزاره" no={1} name="شاخهٔ جست‌وجو" variant="proposition">
        <p>
          روی گرهٔ <Tex tex="v" />، اگر هدف <Tex tex="k" /> کوچک‌تر از کلید گره باشد فقط زیردرخت چپ باز
          می‌شود، اگر بزرگ‌تر باشد فقط زیردرخت راست، و اگر برابر باشد خود همان گره جواب است.
        </p>
        <p>
          <Tex
            tex={String.raw`k < \mathrm{key}(v) \Rightarrow L(v) \qquad k > \mathrm{key}(v) \Rightarrow R(v) \qquad k = \mathrm{key}(v) \Rightarrow v`}
            display
          />
        </p>
      </Stmt>
    </Shell>
  );
}
