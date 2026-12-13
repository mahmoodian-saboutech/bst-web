import { useState } from "react";
import { GlassButton, GlassCard } from "@/components/liquid-glass";
import { Checkbox } from "@/components/liquid-glass/controls/Checkbox";
import { CHOICE_BUTTON_CLASS } from "@/components/ChoicePanel.jsx";
import { FeedbackNote } from "@/components/FeedbackNote.jsx";
import { Badge } from "@/components/ui/badge";
import { recordTask } from "../../lib/progress.js";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { Stmt } from "../../components/Stmt.jsx";
import { MathText, Tex } from "../../components/Tex.jsx";

const CHECKS = [
  {
    id: "mu",
    answer: "b",
    ok: "$\\mu$ همان امید ارتفاع روی همهٔ جایگشت‌های هم‌احتمال است.",
    bad: "$n!$ مخرج است چون هر جایگشت یک درخت می‌سازد، حتی اگر شکل بعضی درخت‌ها یکی باشد.",
    prompt: "$\\mu$ دقیقاً کدام میانگین است؟",
    choices: [
      ["a", "میانگین فقط روی شکل‌های متمایز، هر شکل یک رأی"],
      ["b", "میانگین ارتفاع روی هر $n!$ جایگشت"],
    ],
  },
  {
    id: "jensen",
    answer: "a",
    ok: "چون $2^x$ محدب است، تابعِ امید از امیدِ تابع بزرگ‌تر نمی‌شود.",
    bad: "جهت نابرابری برای تابع محدب این است: $f(\\mathbb{E}[X]) \\le \\mathbb{E}[f(X)]$.",
    prompt: "برای $f(x)=2^{x}$ کدام درست است؟",
    choices: [
      ["a", null, String.raw`2^{\mathbb{E}[H]} \le \mathbb{E}[2^H]`],
      ["c", null, String.raw`2^{\mathbb{E}[H]} \ge \mathbb{E}[2^H]`],
    ],
  },
  {
    id: "rank",
    answer: "b",
    ok: "رتبهٔ $i$ یعنی $i-1$ کلید کوچک‌تر وجود دارد و همه در چپ می‌نشینند.",
    bad: "خود ریشه جزو زیردرخت چپ نیست.",
    prompt: "اگر ریشه رتبهٔ $i$ باشد، زیردرخت چپ چند گره دارد؟",
    choices: [
      ["a", null, "i"],
      ["b", null, "i-1"],
    ],
  },
];

function CheckForm({ check }) {
  const [note, setNote] = useState("");
  const [tone, setTone] = useState("ok");
  const [picked, setPicked] = useState("");
  const [sure, setSure] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    const passed = picked === check.answer;
    setTone(passed ? "ok" : "bad");
    setNote(passed ? check.ok : check.bad);
    recordTask("average", check.id, { passed, mistakes: passed ? 0 : 1 });
  }

  return (
    <form className="mt-4" onSubmit={onSubmit}>
      <GlassCard tint={0.55} blur={6} className="p-4">
        <MathText as="p" className="relative z-10 font-semibold">
          {check.prompt}
        </MathText>
        <div className="relative z-10 mt-3 grid min-w-0 gap-2">
          {check.choices.map(([value, label, tex]) => (
            <GlassButton
              key={value}
              type="button"
              size="lg"
              tint={picked === value ? 0.25 : 0.45}
              material={picked === value ? "tinted" : "clear"}
              className={`${CHOICE_BUTTON_CLASS} ${picked === value ? "bg-moss text-pine" : ""}`.trim()}
              onClick={() => setPicked(value)}
            >
              {tex ? (
                <Tex tex={tex} />
              ) : (
                <MathText as="span" className="min-w-0 text-start wrap-break-word">
                  {label}
                </MathText>
              )}
            </GlassButton>
          ))}
        </div>
        <div className="relative z-10 mt-3">
          <Checkbox
            checked={sure}
            onChange={setSure}
            label="پاسخم را بررسی کرده‌ام"
            description="قبل از ثبت یک‌بار دیگر گزینه‌ها را بخوان."
            color="#0f766e"
            size="md"
          />
        </div>
        <GlassButton
          className="relative z-10 mt-3 bg-pine text-white"
          size="md"
          material="tinted"
          type="submit"
          disabled={!picked || !sure}
        >
          ثبت
        </GlassButton>
        <div className="relative z-10">
          <FeedbackNote tone={tone}>
            {note ? <MathText as="span">{note}</MathText> : null}
          </FeedbackNote>
        </div>
      </GlassCard>
    </form>
  );
}

export default function Proof() {
  return (
    <Shell title="چرا این میانگین لگاریتمی است">
      <PageTitle stageId="proof">چرا این میانگین لگاریتمی است</PageTitle>
      <Stmt kind="قضیه" no={3} name="میانگین ارتفاع" variant="theorem">
        <p>
          اگر درخت با یک جایگشت تصادفی از <Tex tex="n" /> کلید یکتا ساخته شود،{" "}
          <Tex tex={String.raw`\mu = \mathbb{E}[H] = O(\log n)`} />.
        </p>
      </Stmt>
      <p className="mt-4 leading-8">
        سه سؤال کوتاه. هر کدام یک تکه از استدلال جلسه است. هر سه را درست بزن تا این صفحه ثبت شود.
      </p>
      <MathText as="p" className="mt-4 leading-8">
        اگر $h_i$ ارتفاع درخت جایگشت $i$ باشد:
      </MathText>
      <p>
        <Tex tex={String.raw`\mu = \frac{1}{n!}\sum_{i=1}^{n!} h_i = \mathbb{E}[H]`} display />
      </p>
      <p>
        <Tex tex={String.raw`\mu' = \frac{1}{n!}\sum_{i=1}^{n!} 2^{h_i} = \mathbb{E}[2^{H}]`} display />
      </p>
      <CheckForm check={CHECKS[0]} />
      <Stmt kind="لم" no={2} name="نابرابری جنسن" variant="lemma">
        <p>
          اگر <Tex tex="\mu'" /> چندجمله‌ای باشد، <Tex tex="\mu" /> لگاریتمی است. لگاریتم را نمی‌شود بی‌دردسر از
          امید بیرون کشید، چون <Tex tex={String.raw`\log \mathbb{E}[2^{H}]`} /> با <Tex tex={String.raw`\mathbb{E}[H]`} />{" "}
          یکی نیست. تابع <Tex tex="f(x)=2^{x}" /> محدب است و نابرابری جنسن این فاصله را پر می‌کند:{" "}
          <Tex tex={String.raw`2^{\mu} = 2^{\mathbb{E}[H]} \le \mathbb{E}[2^{H}] = \mu'`} />.
        </p>
      </Stmt>
      <CheckForm check={CHECKS[1]} />
      <Stmt kind="لم" no={3} name="رتبهٔ ریشه" variant="lemma">
        <MathText as="p">
          در جایگشت تصادفی، رتبهٔ ریشه یکنواخت بین $1$ و $n$ است. اگر ریشه رتبهٔ $i$ داشته باشد، چپ $i-1$ گره و
          راست $n-i$ گره دارد و این دو زیردرخت خودشان تصادفی‌اند.
        </MathText>
      </Stmt>
      <CheckForm check={CHECKS[2]} />
      <Stmt kind="اثبات" variant="proof">
        <p>
          <Tex tex={String.raw`H = 1 + \max(H_L, H_R)`} display />
        </p>
        <p>
          <Tex
            tex={String.raw`2^{H} = 2\cdot \max(2^{H_L}, 2^{H_R}) \le 2(2^{H_L}+2^{H_R})`}
            display
          />
        </p>
        <p>
          با امیدگیری روی رتبهٔ ریشه{" "}
          <Tex tex={String.raw`\mathbb{E}[2^{H_n}] \le \dfrac{4}{n}\sum_{j=0}^{n-1}\mathbb{E}[2^{H_j}]`} />. با
          استقرا <Tex tex={String.raw`\mathbb{E}[2^{H_n}] \le \dfrac{1}{4}\binom{n+3}{3} = O(n^3)`} />. اتحاد جمع از
          اتحاد چوب‌هاکی می‌آید:
        </p>
        <p>
          <Tex tex={String.raw`\frac{1}{n}\sum_{i=0}^{n-1}\binom{i+3}{3} = \frac{1}{4}\binom{n+3}{3}`} display />
        </p>
        <Stmt kind="تذکر" no={4} variant="remark">
          <p>
            در اسلاید، حد بالای مجموع به‌صورت <Tex tex="n-i" /> نوشته شده و ضریب‌ها با این اتحاد یکی نیست. ایدهٔ
            جلسه همین استقرا است؛ شکل بالا همان ایده را با اندیس درست می‌نویسد.
          </p>
        </Stmt>
        <p className="flex flex-wrap items-center gap-2">
          پس <Tex tex={String.raw`2^{\mu} \le \mu' = O(n^3)`} /> و بنابراین{" "}
          <Tex tex={String.raw`\mu = O(\log n^3) = O(\log n)`} />.
          <Badge variant="outline" aria-hidden="true">
            ∎
          </Badge>
        </p>
      </Stmt>
      <Stmt kind="نتیجه" no={2} variant="corollary">
        <p>درخت یک جایگشت تصادفی با احتمال خوب کوتاه است. درخت دادهٔ مرتب این ضمانت را ندارد.</p>
      </Stmt>
    </Shell>
  );
}
