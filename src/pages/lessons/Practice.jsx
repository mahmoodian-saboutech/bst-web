import { useState } from "react";
import { isBST, plainNode } from "../../lib/bst.js";
import { recordTask } from "../../lib/progress.js";
import { PageTitle, Shell } from "../../components/Shell.jsx";
import { Tex } from "../../components/Tex.jsx";

const NODES = [
  { id: "A", x: 50, y: 10 },
  { id: "B", x: 32, y: 30 },
  { id: "C", x: 70, y: 30 },
  { id: "D", x: 18, y: 52 },
  { id: "E", x: 42, y: 52 },
  { id: "F", x: 84, y: 52 },
  { id: "G", x: 54, y: 76 },
];
const EDGES = [
  ["A", "B"],
  ["A", "C"],
  ["B", "D"],
  ["B", "E"],
  ["C", "F"],
  ["E", "G"],
];
const KEYS = [6, 22, 9, 14, 13, 1, 8];
const SOLUTION = { D: 1, B: 6, E: 8, G: 9, A: 13, C: 14, F: 22 };

function isLeft(parent, child) {
  const a = NODES.find((node) => node.id === parent);
  const b = NODES.find((node) => node.id === child);
  return b.x < a.x;
}

export default function Practice() {
  const [values, setValues] = useState(() => Object.fromEntries(NODES.map((node) => [node.id, null])));
  const [selected, setSelected] = useState("A");
  const [fails, setFails] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [note, setNote] = useState("جایگاه روشن را انتخاب کن و بعد یکی از عددها را بگذار. از چپ‌ترین برگ شروع کن.");
  const [tone, setTone] = useState("ok");

  function place(key) {
    setValues((prev) => ({ ...prev, [selected]: key }));
  }

  function clear() {
    setValues(Object.fromEntries(NODES.map((node) => [node.id, null])));
    setRevealed(false);
    setTone("ok");
    setNote("جایگاه روشن را انتخاب کن و بعد یکی از عددها را بگذار.");
  }

  function check() {
    if (Object.values(values).some((value) => value === null)) {
      setTone("bad");
      setNote("هنوز بعضی جایگاه‌ها خالی‌اند.");
      return;
    }
    const build = (id) => {
      const node = NODES.find((item) => item.id === id);
      const left = EDGES.find((edge) => edge[0] === id && node && isLeft(id, edge[1]));
      const right = EDGES.find((edge) => edge[0] === id && !isLeft(id, edge[1]));
      return plainNode(values[id], left ? build(left[1]) : null, right ? build(right[1]) : null, id);
    };
    const root = build("A");
    if (isBST(root) && revealed) {
      setTone("bad");
      setNote(
        "درست است، ولی پاسخ را دیده بودی. پاک کن و یک بار بدون دیدن جواب بساز تا این تمرین برایت ثبت شود.",
      );
      recordTask("practice", "skeleton", { passed: false, mistakes: fails, revealed: true });
      return;
    }
    if (!isBST(root)) {
      const nextFails = fails + 1;
      setFails(nextFails);
      setTone("bad");
      setNote(
        nextFails < 3
          ? "این جایگذاری BST نیست. میان‌ترتیب این اسکلت باید صعودی باشد."
          : "راهنما: از چپ‌ترین برگ به راست، کلیدها باید ۱، ۶، ۸، ۹، ۱۳، ۱۴، ۲۲ شوند. خودِ عدد هر گره را هنوز نگذار؛ ترتیب جایگاه‌ها را پیدا کن.",
      );
      recordTask("practice", "skeleton", { passed: false, mistakes: nextFails });
      return;
    }
    setTone("ok");
    setNote("درست است. برای این شکل فقط همین یک جایگذاری وجود دارد، چون میان‌ترتیب جایگاه‌ها ثابت است.");
    recordTask("practice", "skeleton", { passed: true, mistakes: 0, revealed: false });
  }

  function reveal() {
    setRevealed(true);
    setValues({ ...SOLUTION });
    setTone("bad");
    setNote("پاسخ نشان داده شد. اگر می‌خواهی تمرین برایت «یاد گرفته» شود، پاک کن و خودت دوباره بساز.");
    recordTask("practice", "skeleton", { passed: false, mistakes: fails, revealed: true });
  }

  const at = Object.fromEntries(NODES.map((node) => [node.id, node]));

  return (
    <Shell title="تمرین اسکلت ثابت" wide>
      <PageTitle stageId="practice">تمرین اسکلت ثابت</PageTitle>
      <p className="mt-3 max-w-3xl leading-7">
        عددهای <Tex tex={String.raw`\{6,22,9,14,13,1,8\}`} /> را طوری در این شکل بگذار که درخت جست‌وجو شود.
        جایگاه میان‌ترتیبی هر دایره ثابت است، پس فقط یک جایگذاری با کلید یکتا وجود دارد: کلیدها باید در میان‌ترتیب
        صعودی باشند.
      </p>
      <p className={`mt-3 text-sm leading-7 ${tone === "ok" ? "" : "text-clay"} ${tone === "ok" && note.includes("درست") ? "text-pine" : ""}`}>
        {note}
      </p>
      <div className="relative mt-3 h-60 rounded-2xl border border-line bg-white">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {EDGES.map(([from, to]) => (
            <line
              key={`${from}-${to}`}
              x1={at[from].x}
              y1={at[from].y}
              x2={at[to].x}
              y2={at[to].y}
              stroke="#b7ad9c"
              strokeWidth="1.2"
            />
          ))}
        </svg>
        {NODES.map((node) => (
          <button
            key={node.id}
            type="button"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className={`absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 bg-white text-sm font-semibold ${
              selected === node.id ? "border-pine" : "border-ink"
            }`}
            aria-label={`جایگاه ${node.id}`}
            onClick={() => setSelected(node.id)}
          >
            {values[node.id] ?? "•"}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {KEYS.map((key) => {
          const used = Object.values(values).includes(key);
          return (
            <button
              key={key}
              type="button"
              disabled={used}
              className="rounded-full border border-line bg-white px-3 py-1 text-sm disabled:opacity-40"
              onClick={() => place(key)}
            >
              {key}
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="rounded-full bg-pine px-4 py-2 text-sm text-white" onClick={check}>
          بررسی
        </button>
        <button type="button" className="rounded-full border border-line bg-white px-4 py-2 text-sm" onClick={clear}>
          پاک کردن
        </button>
        <button type="button" className="rounded-full border border-line bg-white px-4 py-2 text-sm" onClick={reveal}>
          دیدن پاسخ
        </button>
      </div>
    </Shell>
  );
}
