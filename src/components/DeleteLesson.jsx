import { useMemo, useState } from "react";
import { BST } from "../lib/bst.js";
import { recordTask } from "../lib/progress.js";
import { ChoicePanel, usePlayFrames } from "./ChoicePanel.jsx";
import { TreeView } from "./TreeView.jsx";

const KEYS = [8, 3, 10, 1, 6, 14, 4, 7, 13];

function childCount(node) {
  return Number(Boolean(node.left)) + Number(Boolean(node.right));
}

function framesFor(key, setView) {
  const tree = BST.fromKeys(KEYS);
  const node = tree.search(key);
  const count = childCount(node);
  const frames = [
    {
      prompt: `گره ${key} چند فرزند دارد؟`,
      choices: [
        { id: "0", label: "هیچ" },
        { id: "1", label: "یکی" },
        { id: "2", label: "دو تا" },
      ],
      expect: String(count),
      ok:
        count === 2
          ? "دو فرزند دارد؛ باید جانشین میان‌ترتیبی را پیدا کنیم."
          : "این حالت ساده است و گره با فرزندش، یا با تهی، عوض می‌شود.",
      wrong: { default: "فرزند چپ و راست را جدا بشمار. نوه‌ها فرزند مستقیم نیستند." },
      show() {
        setView({ root: tree.root, currentId: node.id, foundId: node.id });
      },
    },
  ];
  if (count === 2) {
    const successor = tree.minNode(node.right);
    frames.push({
      prompt: "جانشین، کمینهٔ زیردرخت راست است. کدام کلید باید جای ۳ را بگیرد؟",
      choices: [4, 6, 7, 8].map((value) => ({ id: String(value), label: String(value) })),
      expect: String(successor.key),
      ok: `${successor.key} چپ‌ترین گرهٔ زیردرخت راست است و خودش فرزند چپ ندارد.`,
      wrong: { default: "از فرزند راست شروع کن و تا جایی که فرزند چپ دارد پایین برو." },
      show() {
        setView({ root: tree.root, currentId: successor.id, pathIds: [node.id, successor.id] });
      },
    });
  }
  return frames;
}

export function DeleteLesson({ taskId, keyValue }) {
  const [view, setView] = useState({ root: BST.fromKeys(KEYS).root });
  const [status, setStatus] = useState("");
  const frames = useMemo(() => framesFor(keyValue, setView), [keyValue]);
  const play = usePlayFrames(frames, {
    onDone(mistakes) {
      const after = BST.fromKeys(KEYS);
      after.delete(keyValue);
      setView({ root: after.root });
      recordTask("delete", taskId, { passed: true, mistakes });
      setStatus(
        mistakes
          ? `${mistakes} تشخیص نادرست داشتی. یک بار دیگر بدون خطا حل کن.`
          : "درست تشخیص دادی. درختِ بعد از حذف این‌جاست و می‌توانی بروی صفحهٔ بعد.",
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
