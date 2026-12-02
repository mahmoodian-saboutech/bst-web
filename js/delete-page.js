import { BST } from "./bst.js";
import { recordTask } from "./progress.js";
import { choiceBox, playFrames } from "./runner.js";
import { mountShell } from "./shell.js";
import { renderTree } from "./tree-view.js";
import { mountTex } from "./tex.js";

mountShell({ depth: 1, active: "delete" });
mountTex();

const keys = [8, 3, 10, 1, 6, 14, 4, 7, 13];
const tasks = [
  { id: "leaf", label: "حذف ۱", key: 1, expectCase: "0", successor: null },
  { id: "one", label: "حذف ۱۴", key: 14, expectCase: "1", successor: null },
  { id: "two", label: "حذف ۳", key: 3, expectCase: "2", successor: 4 },
];

const picker = document.querySelector("#task-picker");
const treeHost = document.querySelector("#tree");
const ui = choiceBox(document.querySelector("#panel"));
const status = document.querySelector("#delete-status");
let running = false;

function childCount(node) {
  return Number(Boolean(node.left)) + Number(Boolean(node.right));
}

function framesFor(key) {
  const tree = BST.fromKeys(keys);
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
      ok: count === 2 ? "دو فرزند دارد؛ باید جانشین میان‌ترتیبی را پیدا کنیم." : "این حالت ساده است و گره با فرزندش، یا با تهی، عوض می‌شود.",
      wrong: {
        default: "فرزند چپ و راست را جدا بشمار. نوه‌ها فرزند مستقیم نیستند.",
      },
      show() {
        renderTree(treeHost, tree.root, { currentId: node.id, foundId: node.id });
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
      wrong: {
        default: "از فرزند راست شروع کن و تا جایی که فرزند چپ دارد پایین برو.",
      },
      show() {
        renderTree(treeHost, tree.root, { currentId: successor.id, pathIds: [node.id, successor.id] });
      },
    });
  }
  return frames;
}

for (const task of tasks) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "rounded-full border border-line bg-white px-4 py-2 text-sm hover:border-pine";
  button.textContent = task.label;
  button.addEventListener("click", () => run(task));
  picker.append(button);
}

async function run(task) {
  if (running) return;
  running = true;
  const mistakes = await playFrames(ui, framesFor(task.key));
  const after = BST.fromKeys(keys);
  after.delete(task.key);
  renderTree(treeHost, after.root);
  recordTask("delete", task.id, { passed: true, mistakes });
  status.textContent = mistakes
    ? `${mistakes} تشخیص نادرست داشتی. یک بار دیگر بدون خطا حل کن.`
    : "درست تشخیص دادی. درختِ بعد از حذف این‌جاست و می‌توانی بروی صفحهٔ بعد.";
  running = false;
}

const only = document.body.dataset.task;
if (only) {
  if (picker) picker.hidden = true;
  run(tasks.find((task) => task.id === only));
} else {
  renderTree(treeHost, BST.fromKeys(keys).root);
}
