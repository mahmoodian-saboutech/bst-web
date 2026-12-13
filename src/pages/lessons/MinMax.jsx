import { useMemo, useState } from "react";
import { GlassButton } from "@/components/liquid-glass";
import { FeedbackNote } from "@/components/FeedbackNote.jsx";
import { BST } from "../../lib/bst.js";
import { recordTask } from "../../lib/progress.js";
import { CodeBlock } from "../../components/CodeBlock.jsx";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { Stmt } from "../../components/Stmt.jsx";
import { Tex } from "../../components/Tex.jsx";
import { TreeView } from "../../components/TreeView.jsx";

const CODE = `def findMin(node):
    if node.leftChild is None:
        return node
    else:
        return findMin(node.leftChild)

def findMax(node):
    if node.rightChild is None:
        return node
    else:
        return findMax(node.rightChild)`;

export default function MinMax() {
  const tree = useMemo(() => BST.fromKeys([28, 20, 34, 17, 25, 30, 70, 19, 22, 32, 50]), []);
  const minNode = tree.minNode();
  const maxNode = tree.maxNode();
  const [phase, setPhase] = useState("min");
  const [mistakes, setMistakes] = useState(0);
  const [note, setNote] = useState("روی کوچک‌ترین کلید کلیک کن.");
  const [tone, setTone] = useState("ok");
  const [currentId, setCurrentId] = useState(null);
  const [pathIds, setPathIds] = useState([]);
  const [foundId, setFoundId] = useState(null);
  const [watching, setWatching] = useState(false);

  function onPick(node) {
    if (phase === "done" || watching) return;
    const target = phase === "min" ? minNode : maxNode;
    if (node.id !== target.id) {
      setMistakes((m) => m + 1);
      setTone("bad");
      setNote(
        phase === "min"
          ? `${node.key} کمینه نیست. از ریشه همیشه به چپ برو تا فرزندی در چپ نماند.`
          : `${node.key} بیشینه نیست. از ریشه همیشه به راست برو.`,
      );
      return;
    }
    setTone("ok");
    if (phase === "min") {
      setNote(`${node.key} چپ‌ترین گره و کمینه است. حالا بزرگ‌ترین کلید را انتخاب کن.`);
      setPhase("max");
      setCurrentId(node.id);
      setFoundId(node.id);
      return;
    }
    setPhase("done");
    setCurrentId(node.id);
    setFoundId(node.id);
    setNote(
      `${node.key} راست‌ترین گره و بیشینه است. هر دو را درست پیدا کردی${
        mistakes ? `، بعد از ${mistakes} انتخاب نادرست` : ""
      }.`,
    );
    recordTask("minmax", "click-ends", { passed: true, mistakes });
  }

  async function watch() {
    if (watching) return;
    setWatching(true);
    const walk = [];
    let node = tree.root;
    while (node) {
      walk.push(node.id);
      node = node.left;
    }
    for (const id of walk) {
      setCurrentId(id);
      setPathIds(walk);
      setFoundId(id === minNode.id ? id : null);
      await wait(450);
    }
    const right = [];
    node = tree.root;
    while (node) {
      right.push(node.id);
      node = node.right;
    }
    for (const id of right) {
      setCurrentId(id);
      setPathIds(right);
      setFoundId(id === maxNode.id ? id : null);
      await wait(450);
    }
    setWatching(false);
  }

  return (
    <Shell title="کمینه و بیشینه" wide>
      <PageTitle stageId="minmax">کمینه و بیشینه</PageTitle>
      <Stmt kind="مثال" no={1} name="کمینه و بیشینه" variant="example">
        <p>
          کوچک‌ترین کلید، چپ‌ترین گره است: از ریشه آن‌قدر به چپ برو که فرزند چپ تهی شود. بزرگ‌ترین کلید،
          راست‌ترین گره است. طول هر دو مسیر حداکثر ارتفاع است، پس هر دو <Tex tex="O(h)" /> اند. این درخت
          همان مثال جلسه است که کمینه‌اش ۱۷ و بیشینه‌اش ۷۰ است.
        </p>
      </Stmt>
      {tone === "bad" || note.includes("است") || note.includes("درست") ? (
        <FeedbackNote tone={tone}>{note}</FeedbackNote>
      ) : (
        <p className="mt-3 text-sm leading-7 text-muted-foreground">{note}</p>
      )}
      <TreeView
        root={tree.root}
        currentId={currentId}
        pathIds={pathIds}
        foundId={foundId || (phase === "done" ? maxNode.id : phase === "max" ? minNode.id : null)}
        onSelect={phase === "done" ? null : onPick}
      />
      <GlassButton
        type="button"
        size="md"
        material="tinted"
        className="mt-3 bg-pine text-white"
        disabled={phase !== "done" || watching}
        onClick={watch}
      >
        مسیر را نشان بده
      </GlassButton>
      <CodeBlock code={CODE} title="کد کمینه و بیشینه" />
    </Shell>
  );
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
