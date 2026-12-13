import { useMemo, useState } from "react";
import { GlassCard } from "@/components/liquid-glass";
import { FeedbackNote } from "@/components/FeedbackNote.jsx";
import { BST, inorder } from "../../lib/bst.js";
import { recordTask } from "../../lib/progress.js";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { Stmt } from "../../components/Stmt.jsx";
import { Tex } from "../../components/Tex.jsx";
import { TreeView } from "../../components/TreeView.jsx";

export default function Inorder() {
  const tree = useMemo(() => BST.fromKeys([4, 2, 6, 1, 3, 5, 7]), []);
  const order = useMemo(() => inorder(tree.root), [tree]);
  const [picked, setPicked] = useState([]);
  const [mistakes, setMistakes] = useState(0);
  const [note, setNote] = useState("");
  const [tone, setTone] = useState("ok");
  const [done, setDone] = useState(false);

  function nodeByKey(node, key) {
    if (!node) return null;
    if (node.key === key) return node;
    return nodeByKey(node.left, key) || nodeByKey(node.right, key);
  }

  const next = done ? null : nodeByKey(tree.root, order[picked.length]);

  function choose(node) {
    if (done) return;
    const expectKey = order[picked.length];
    if (node.key !== expectKey) {
      setMistakes((m) => m + 1);
      setTone("bad");
      setNote(
        `نوبت ${expectKey} است. میان‌ترتیب اول همهٔ زیردرخت چپ را می‌نویسد، بعد خود گره، بعد همهٔ راست.`,
      );
      recordTask("definition", "inorder", { passed: false, mistakes: 1 });
      return;
    }
    const nextPicked = [...picked, node];
    setPicked(nextPicked);
    setTone("ok");
    if (nextPicked.length === order.length) {
      setDone(true);
      const sorted = nextPicked.every((item, index) => index === 0 || item.key > nextPicked[index - 1].key);
      let text = sorted
        ? "دنباله اکیداً صعودی است: ۱ تا ۷. با کلیدهای یکتا، BST بودن و اکیداً صعودی بودن میان‌ترتیب هم‌ارزند."
        : "دنباله مرتب نشد.";
      text +=
        mistakes === 0
          ? " این صفحه ثبت شد."
          : " ترتیب را فهمیدی، ولی یک کلیک غلط داشتی. یک بار بدون خطا تکرار کن تا صفحه ثبت شود.";
      setNote(text);
      recordTask("definition", "inorder", { passed: true, mistakes });
      return;
    }
    setNote(`${node.key} سر جایش نشست.`);
  }

  return (
    <Shell title="میان‌ترتیب را خودت بساز">
      <PageTitle stageId="inorder">میان‌ترتیب را خودت بساز</PageTitle>
      <p className="mt-3 leading-7">
        اول همهٔ زیردرخت چپ، بعد خود گره، بعد همهٔ زیردرخت راست. گرهٔ زرد نوبت بعدی است؛ روی همان کلیک کن تا
        دنباله ۱، ۲، ۳، ۴، ۵، ۶، ۷ شود.
      </p>
      <TreeView
        root={tree.root}
        compact
        pathIds={picked.map((node) => node.id)}
        currentId={next ? next.id : null}
        onSelect={done ? null : choose}
      />
      <GlassCard tint={0.55} blur={6} className="relative z-20 mt-3 p-4">
        <p className="relative z-10 text-sm text-ink/70">دنباله‌ای که ساختی</p>
        <p className="relative z-10 mt-1 font-semibold">
          {picked.length ? picked.map((node) => node.key).join(" ، ") : "روی گره زرد کلیک کن."}
        </p>
        <div className="relative z-10">
          <FeedbackNote tone={tone}>{note}</FeedbackNote>
        </div>
      </GlassCard>
      <Stmt kind="قضیه" no={1} name="میان‌ترتیب" variant="theorem">
        <p>
          <Tex
            tex={String.raw`\mathrm{inorder}(v)=\mathrm{inorder}(L(v))\cdot \mathrm{key}(v)\cdot \mathrm{inorder}(R(v))`}
            display
          />
        </p>
        <p>
          با کلیدهای یکتا، درخت BST است اگر و تنها اگر این دنباله اکیداً صعودی باشد. اگر درختی BST باشد، همهٔ
          چپ پیش از گره می‌آید و از آن کوچک‌تر است. اگر کلیدی در زیردرخت چپ از گره بزرگ‌تر باشد، همان کلید پیش
          از گره می‌آید و صعود می‌شکند.
        </p>
      </Stmt>
    </Shell>
  );
}
