import { useMemo, useState } from "react";
import { GlassButton, GlassCard } from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { FeedbackNote } from "@/components/FeedbackNote.jsx";
import { BST, heightOf } from "../../lib/bst.js";
import { recordTask } from "../../lib/progress.js";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { Stmt } from "../../components/Stmt.jsx";
import { MathText, Tex } from "../../components/Tex.jsx";
import { TreeView } from "../../components/TreeView.jsx";

export default function Height() {
  const n = 7;
  const lower = Math.floor(Math.log2(n));
  const sorted = useMemo(() => BST.fromKeys([1, 2, 3, 4, 5, 6, 7]), []);
  const short = useMemo(() => BST.fromKeys([4, 2, 6, 1, 3, 5, 7]), []);
  const [perm, setPerm] = useState("");
  const [permTree, setPermTree] = useState(null);
  const [permNote, setPermNote] = useState("");
  const [permTone, setPermTone] = useState("ok");

  function onPerm(event) {
    event.preventDefault();
    const parts = perm
      .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
      .split(/[^\d]+/)
      .filter(Boolean)
      .map(Number);
    const expected = [1, 2, 3, 4, 5, 6, 7];
    const same =
      parts.length === 7 && expected.every((key) => parts.includes(key)) && new Set(parts).size === 7;
    if (!same) {
      setPermTone("bad");
      setPermNote("باید جایگشتی از ۱ تا ۷ باشد؛ هر عدد دقیقاً یک بار.");
      setPermTree(null);
      recordTask("height", "short-perm", { passed: false, mistakes: 1 });
      return;
    }
    const tree = BST.fromKeys(parts);
    setPermTree(tree.root);
    const height = heightOf(tree.root);
    const passed = height === lower;
    setPermTone(passed ? "ok" : "bad");
    setPermNote(
      passed
        ? `ارتفاع $${height}$ است و به کران پایین رسیده. عنصر میانیِ بازه باید زودتر در ریشه بنشیند.`
        : `ارتفاع $${height}$ است، ولی $\\lfloor \\lg 7 \\rfloor = ${lower}$. ریشه را نزدیک میانه بگیر و برای هر زیردرخت هم همین کار را بکن.`,
    );
    recordTask("height", "short-perm", { passed, mistakes: passed ? 0 : 1 });
  }

  return (
    <Shell title="همان کلیدها، دو ارتفاع" wide>
      <PageTitle stageId="height">همان کلیدها، دو ارتفاع</PageTitle>
      <Stmt kind="قضیه" no={2} name="کران ارتفاع" variant="theorem">
        <p>
          ارتفاع را تعداد یال‌های بلندترین مسیر از ریشه تا برگ می‌گیریم. برای درختی با <Tex tex="n \ge 1" /> گره:
        </p>
        <p>
          <Tex tex={String.raw`\lfloor \lg n \rfloor \le h \le n-1`} display />
        </p>
      </Stmt>
      <form className="mt-3" onSubmit={onPerm}>
        <GlassCard tint={0.55} blur={6} className="p-4">
          <h2 className="relative z-10 font-semibold">خودت یک درخت کوتاه بساز</h2>
          <p className="relative z-10 mt-2 text-sm leading-7">
            جایگشتی از ۱ تا ۷ بنویس که ارتفاع درختِ حاصل برابر <Tex tex={String.raw`\lfloor \lg 7 \rfloor = 2`} />{" "}
            شود. بعد از ثبت، دو مثال پایین را با درخت خودت مقایسه کن.
          </p>
          <GlassInput
            className="relative z-10 mt-3 w-full"
            size="lg"
            placeholder="مثلاً 4 2 6 1 3 5 7"
            value={perm}
            onValueChange={(v) => setPerm(String(v ?? ""))}
            clearable={false}
          />
          <GlassButton size="md" material="tinted" type="submit" className="relative z-10 mt-3 bg-pine text-white">
            بررسی ارتفاع
          </GlassButton>
          {permTree ? (
            <div className="relative z-10">
              <TreeView root={permTree} />
            </div>
          ) : null}
          <div className="relative z-10">
            <FeedbackNote tone={permTone}>
              {permNote ? <MathText as="span">{permNote}</MathText> : null}
            </FeedbackNote>
          </div>
        </GlassCard>
      </form>
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <GlassCard tint={0.55} blur={6} className="p-3">
          <h2 className="relative z-10 font-semibold">
            ارتفاع نزدیک <Tex tex="n" />
          </h2>
          <div className="relative z-10">
            <TreeView root={sorted.root} dy={20} dx={36} radius={9} pad={12} />
          </div>
          <MathText as="p" className="relative z-10 mt-2 text-sm leading-7">
            {`درج ۱ تا ۷. ارتفاع = $${sorted.height()}$ و کران بالا $n-1 = ${n - 1}$.`}
          </MathText>
        </GlassCard>
        <GlassCard tint={0.55} blur={6} className="p-3">
          <h2 className="relative z-10 font-semibold">
            ارتفاع نزدیک <Tex tex={String.raw`\lg n`} />
          </h2>
          <div className="relative z-10">
            <TreeView root={short.root} compact />
          </div>
          <MathText as="p" className="relative z-10 mt-2 text-sm leading-7">
            {`درج ۴، ۲، ۶، ۱، ۳، ۵، ۷. ارتفاع = $${short.height()}$ و کران پایین $\\lfloor \\lg ${n} \\rfloor = ${lower}$.`}
          </MathText>
        </GlassCard>
      </div>
      <p className="mt-4 max-w-3xl leading-7">
        کران بالا درختِ مسیر است و کران پایین درختِ تا حد ممکن پر است، چون تا ارتفاع <Tex tex="h" /> حداکثر{" "}
        <Tex tex={String.raw`2^{h+1}-1`} /> گره جا می‌شود. جست‌وجو، درج و حذف همگی <Tex tex="O(h)" /> هستند.
        درخت‌های خودمتعادل، مثل AVL و B+، ارتفاع را <Tex tex={String.raw`\Theta(\ln n)`} /> نگه می‌دارند.
      </p>
    </Shell>
  );
}
