import { useState } from "react";
import { isBST, plainNode, violatingIds } from "../lib/bst.js";
import { recordTask } from "../lib/progress.js";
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
      {ids.includes("skew") ? (
        <p className="mt-3 text-sm text-pine">
          {isBST(null)
            ? "درخت تهی یک BST معتبر است. جست‌وجو در آن همان تهی است، چون هیچ گره‌ای برای مقایسه نیست."
            : ""}
        </p>
      ) : null}
    </>
  );
}

function ChallengeCard({ challenge, solo, onResult }) {
  const [feedback, setFeedback] = useState(null);
  const [treeOpts, setTreeOpts] = useState({ compact: true });

  function judge(saysValid) {
    const ok = saysValid === challenge.valid;
    const bad = challenge.valid ? [] : violatingIds(challenge.root);
    setTreeOpts({
      compact: true,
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
    recordTask("definition", challenge.id, result);
    onResult(result);
  }

  return (
    <section className="rounded-2xl border border-line bg-white p-4">
      <h3 className="font-semibold">{solo ? challenge.title : challenge.title}</h3>
      <p className="mt-1 text-sm leading-7">قبل از نگاه کردن به پایین درخت، بگو این شکل BST است یا نه.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-full border border-line px-4 py-2 text-sm hover:border-pine"
          onClick={() => judge(true)}
        >
          BST است
        </button>
        <button
          type="button"
          className="rounded-full border border-line px-4 py-2 text-sm hover:border-pine"
          onClick={() => judge(false)}
        >
          BST نیست
        </button>
      </div>
      {feedback ? (
        <p className={`mt-3 text-sm leading-7 ${feedback.tone === "ok" ? "text-pine" : "text-clay"}`}>
          {feedback.text}
        </p>
      ) : null}
      <TreeView root={challenge.root} {...treeOpts} />
      <p className="mt-2 text-sm text-ink/70">میان‌ترتیب: {formatInorder(challenge.root)}</p>
    </section>
  );
}
