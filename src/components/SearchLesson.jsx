import { useMemo, useState } from "react";
import { BST } from "../lib/bst.js";
import { recordTask } from "../lib/progress.js";
import { SIDES, compareExpect, explainCompare } from "../lib/runner.js";
import { ChoicePanel, usePlayFrames } from "./ChoicePanel.jsx";
import { TreeView } from "./TreeView.jsx";

export function buildSearchFrames(root, target, setView) {
  const frames = [];
  let node = root;
  const path = [];
  while (node) {
    path.push(node.id);
    const expect = compareExpect(target, node.key);
    const snapshotPath = [...path];
    const current = node.id;
    frames.push({
      prompt: `هدف ${target} را با گره ${node.key} مقایسه کن.`,
      choices: SIDES,
      expect,
      ok: explainCompare(target, node.key)[expect],
      wrong: explainCompare(target, node.key),
      show() {
        setView({ currentId: current, pathIds: snapshotPath, foundId: expect === "eq" ? current : null });
      },
    });
    if (expect === "eq") break;
    const next = expect === "left" ? node.left : node.right;
    if (!next) {
      frames.push({
        prompt: `فرزند ${expect === "left" ? "چپ" : "راست"} وجود ندارد. نتیجهٔ جست‌وجو چیست؟`,
        choices: [
          { id: "absent", label: "کلید در درخت نیست" },
          { id: "eq", label: "پیدا شد" },
        ],
        expect: "absent",
        ok: "جست‌وجو ناموفق است و تابع None برمی‌گرداند.",
        wrong: { eq: "گره‌ای با این کلید نساختیم.", default: "مسیر تمام شده است." },
        show() {
          setView({ currentId: current, pathIds: snapshotPath });
        },
      });
      break;
    }
    node = next;
  }
  return frames;
}

export function SearchLesson({ taskId, keys, target, topic = "search" }) {
  const tree = useMemo(() => BST.fromKeys(keys), [keys]);
  const [view, setView] = useState({});
  const [status, setStatus] = useState("");
  const frames = useMemo(
    () => buildSearchFrames(tree.root, target, setView),
    [tree, target],
  );
  const play = usePlayFrames(frames, {
    onDone(mistakes) {
      recordTask(topic, taskId, { passed: true, mistakes });
      setStatus(
        mistakes === 0
          ? "بدون خطا انجام شد. می‌توانی بروی صفحهٔ بعد."
          : `تمام شد، ولی ${mistakes} انتخاب نادرست داشتی. یک بار دیگر بدون خطا حل کن تا این صفحه ثبت شود.`,
      );
    },
  });

  return (
    <>
      <TreeView root={tree.root} {...view} />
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
