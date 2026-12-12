import { useMemo, useState } from "react";
import { BST } from "../lib/bst.js";
import { recordTask } from "../lib/progress.js";
import { SIDES, compareExpect, explainCompare } from "../lib/runner.js";
import { ChoicePanel, usePlayFrames } from "./ChoicePanel.jsx";
import { TreeView } from "./TreeView.jsx";

const BASE = [8, 3, 10, 1, 6, 14];

function framesFor(key, setView) {
  const tree = BST.fromKeys(BASE);
  const frames = [];
  let node = tree.root;
  const path = [];
  while (node) {
    path.push(node.id);
    const expect = compareExpect(key, node.key);
    const current = node.id;
    const snapshot = [...path];
    if (expect === "eq") {
      frames.push({
        prompt: `به گره ${node.key} رسیده‌ای و کلید جدید هم ${key} است.`,
        choices: [
          { id: "keep", label: "تکراری است؛ درج نکن" },
          { id: "left", label: "باز هم به چپ برو" },
        ],
        expect: "keep",
        ok: "در این درس کلید یکتا است و درج نادیده گرفته می‌شود.",
        wrong: { default: "کلید تکراری را در این مدل ذخیره نمی‌کنیم." },
        show() {
          setView({ root: tree.root, currentId: current, pathIds: snapshot });
        },
      });
      break;
    }
    const next = expect === "left" ? node.left : node.right;
    frames.push({
      prompt: `${key} را با ${node.key} مقایسه کن.`,
      choices: SIDES,
      expect,
      ok: next
        ? explainCompare(key, node.key)[expect]
        : `فرزند ${expect === "left" ? "چپ" : "راست"} خالی است؛ ${key} همین‌جا ساخته می‌شود.`,
      wrong: explainCompare(key, node.key),
      show() {
        setView({ root: tree.root, currentId: current, pathIds: snapshot });
      },
    });
    if (!next) break;
    node = next;
  }
  return frames;
}

export function InsertLesson({ taskId, keyValue }) {
  const [view, setView] = useState({ root: BST.fromKeys(BASE).root });
  const [status, setStatus] = useState("");
  const frames = useMemo(() => framesFor(keyValue, setView), [keyValue]);
  const play = usePlayFrames(frames, {
    onDone(mistakes) {
      const after = BST.fromKeys(BASE);
      after.insert(keyValue);
      setView({ root: after.root, foundId: after.search(keyValue)?.id || null });
      recordTask("insert", taskId, { passed: true, mistakes });
      setStatus(
        mistakes
          ? `تمام شد با ${mistakes} خطای میانی. یک بار بدون خطا تکرار کن تا صفحه ثبت شود.`
          : "بدون خطا انجام شد. می‌توانی بروی صفحهٔ بعد.",
      );
    },
  });

  return (
    <>
      <TreeView root={view.root} currentId={view.currentId} pathIds={view.pathIds} foundId={view.foundId} />
      {!play.done ? (
        <ChoicePanel
          prompt={play.prompt}
          choices={play.choices}
          note={play.note}
          noteTone={play.noteTone}
          disabled={play.locked}
          onChoose={play.choose}
        />
      ) : null}
      {status ? <p className="mt-3 text-sm leading-7">{status}</p> : null}
    </>
  );
}
