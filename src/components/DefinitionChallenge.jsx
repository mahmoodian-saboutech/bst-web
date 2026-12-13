import { useState } from "react";
import { GlassButton, GlassCard } from "@/components/liquid-glass";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import { toast } from "@/components/liquid-glass/glass-toast";
import { FeedbackNote } from "@/components/FeedbackNote.jsx";
import { Badge } from "@/components/ui/badge";
import { isBST, plainNode, violatingIds } from "@/lib/bst.js";
import { recordTask } from "@/lib/progress.js";
import { TreeView, formatInorder } from "./TreeView.jsx";

export const DEFINITION_CHALLENGES = {
  "valid-balanced": {
    id: "valid-balanced",
    title: "درخت ۱",
    valid: true,
    root: plainNode(
      8,
      plainNode(3, plainNode(1), plainNode(6, plainNode(4), plainNode(7))),
      plainNode(12, plainNode(10), plainNode(14)),
      "r1",
    ),
  },
  grandchild: {
    id: "grandchild",
    title: "درخت ۲",
    valid: false,
    root: plainNode(10, plainNode(4, plainNode(2), plainNode(12, null, null, "bad12")), plainNode(15), "r2"),
  },
  skew: {
    id: "skew",
    title: "درخت ۳",
    valid: true,
    root: plainNode(1, null, plainNode(2, null, plainNode(3, null, plainNode(4))), "r3"),
  },
  duplicate: {
    id: "duplicate",
    title: "درخت ۴",
    valid: false,
    root: plainNode(5, plainNode(2), plainNode(5, null, null, "dup"), "r4"),
  },
};

export function DefinitionChallenges({ ids }) {
  const visible = ids.map((id) => ({ ...DEFINITION_CHALLENGES[id], result: null }));
  const [results, setResults] = useState({});

  const summary = visible
    .map((item) => {
      const name = visible.length === 1 ? "این درخت" : item.title;
      const result = results[item.id];
      if (!result) return `${name}: هنوز قضاوت نکرده‌ای`;
      if (result.passed && result.mistakes === 0) return `${name}: درست، صفحه ثبت شد`;
      if (result.passed) return `${name}: بالاخره درست شد، ولی اول اشتباه بود`;
      return `${name}: نادرست`;
    })
    .join(" · ");

  return (
    <>
      <p className="mt-2 text-sm leading-7">{summary}</p>
      <div className="mt-3 space-y-3">
        {visible.map((challenge) => (
          <ChallengeCard
            key={challenge.id}
            challenge={challenge}
            solo={visible.length === 1}
            onResult={(result) => setResults((prev) => ({ ...prev, [challenge.id]: result }))}
          />
        ))}
      </div>
      {ids.includes("skew") && isBST(null) ? (
        <FeedbackNote tone="ok">
          درخت تهی یک BST معتبر است. جست‌وجو در آن همان تهی است، چون هیچ گره‌ای برای مقایسه نیست.
        </FeedbackNote>
      ) : null}
    </>
  );
}

function ChallengeCard({ challenge, solo, onResult }) {
  const [feedback, setFeedback] = useState(null);
  const [compact, setCompact] = useState(true);
  const [treeOpts, setTreeOpts] = useState({ compact: true });

  function judge(saysValid) {
    const ok = saysValid === challenge.valid;
    const bad = challenge.valid ? [] : violatingIds(challenge.root);
    setTreeOpts({
      compact,
      badIds: bad,
      foundId: challenge.valid ? challenge.root.id : null,
    });
    let text = "";
    let tone = "ok";
    if (ok && challenge.valid) {
      const validOk = {
        "valid-balanced":
          "درست است. برای هر گره، همهٔ کلیدهای زیردرخت چپ کوچک‌تر و همهٔ کلیدهای زیردرخت راست بزرگ‌ترند، و هر دو زیردرخت هم همین قاعده را دارند.",
        skew: "درست است. زنجیرهٔ راست BST است: زیردرخت چپ هر گره تهی است و هر کلید از جدهایش بزرگ‌تر است. مورب بودن فقط جست‌وجو را به درازای زنجیره می‌کشاند.",
      };
      text = validOk[challenge.id] || "درست است. قاعدهٔ BST برای هر گره برقرار است.";
    } else if (ok && !challenge.valid) {
      text =
        challenge.id === "duplicate"
          ? "درست است. کلید تکراری ذخیره نمی‌شود. گرهٔ مشخص‌شده با یک جد برابر است و نامساوی اکید را ندارد."
          : "درست است. ۱۲ فرزند راست ۴ است و از ۴ بزرگ‌تر، پس مقایسهٔ فرزند مستقیم ردش نمی‌کند. اما ۱۲ در زیردرخت چپ ۱۰ است و از آن جد بزرگ‌تر است.";
    } else {
      tone = "bad";
      const validHint = {
        "valid-balanced":
          "این درخت معتبر است. برای هر گره، کلیدهای زیردرخت چپ کوچک‌تر و کلیدهای زیردرخت راست بزرگ‌ترند.",
        skew: "این یکی معتبر است. مورب بودن اعتبار را عوض نمی‌کند؛ جست‌وجو را کند می‌کند.",
      };
      const invalidHint = {
        grandchild:
          "این درخت BST نیست. گرهٔ قرمز نسبت به پدر مستقیم درست به نظر می‌رسد، ولی از یک جد بزرگ‌تر است و در زیردرخت چپ او نشسته.",
        duplicate:
          "این درخت در این درس BST نیست. دو گره کلید برابر دارند و مقایسه سمت را مشخص نمی‌کند.",
      };
      text = challenge.valid
        ? validHint[challenge.id] || "این درخت معتبر است."
        : invalidHint[challenge.id] ||
          "این درخت خاصیت BST را ندارد. به گرهٔ قرمز و جای آن نسبت به جدش نگاه کن.";
    }
    const result = { passed: ok, mistakes: ok ? 0 : 1 };
    setFeedback({ text, tone });
    if (ok) toast.success(text);
    else toast(text);
    recordTask("definition", challenge.id, result);
    onResult(result);
  }

  return (
    <GlassCard tint={0.55} blur={6} className="p-4">
      <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold">{challenge.title}</h3>
            <Badge variant="outline">{solo ? "تمرین" : "چالش"}</Badge>
          </div>
          <p className="text-sm leading-7 text-muted-foreground">
            قبل از نگاه کردن به پایین درخت، بگو این شکل BST است یا نه.
          </p>
        </div>
        <Switch
          checked={compact}
          onChange={(next) => {
            setCompact(next);
            setTreeOpts((prev) => ({ ...prev, compact: next }));
          }}
          label="نمای فشرده"
          size="sm"
          color="#0f766e"
          labelSide="left"
        />
      </div>
      <div className="relative z-10 mt-3 flex flex-wrap gap-2">
        <GlassButton type="button" size="md" tint={0.4} onClick={() => judge(true)}>
          BST است
        </GlassButton>
        <GlassButton type="button" size="md" tint={0.4} onClick={() => judge(false)}>
          BST نیست
        </GlassButton>
      </div>
      <div className="relative z-10">
        <FeedbackNote tone={feedback?.tone}>{feedback?.text}</FeedbackNote>
      </div>
      <div className="relative z-10">
        <TreeView root={challenge.root} {...treeOpts} />
        <p className="mt-2 text-sm text-muted-foreground">میان‌ترتیب: {formatInorder(challenge.root)}</p>
      </div>
    </GlassCard>
  );
}
