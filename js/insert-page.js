import { BST } from "./bst.js";
import { recordTask } from "./progress.js";
import { SIDES, choiceBox, compareExpect, explainCompare, playFrames } from "./runner.js";
import { mountShell } from "./shell.js";
import { renderTree } from "./tree-view.js";
import { mountTex } from "./tex.js";

mountShell({ depth: 1, active: "insert" });
mountTex();

const base = [8, 3, 10, 1, 6, 14];
const tasks = [
  { id: "insert-7", label: "درج ۷", key: 7 },
  { id: "insert-0", label: "درج ۰", key: 0 },
  { id: "insert-6", label: "درج ۶ (تکراری)", key: 6 },
];

const picker = document.querySelector("#task-picker");
const treeHost = document.querySelector("#tree");
const ui = choiceBox(document.querySelector("#panel"));
const status = document.querySelector("#insert-status");
let running = false;

function framesFor(keys, key) {
  const tree = BST.fromKeys(keys);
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
          renderTree(treeHost, tree.root, { currentId: current, pathIds: snapshot });
        },
      });
      break;
    }
    const next = expect === "left" ? node.left : node.right;
    frames.push({
      prompt: `${key} را با ${node.key} مقایسه کن.`,
      choices: SIDES,
      expect,
      ok: next ? explainCompare(key, node.key)[expect] : `فرزند ${expect === "left" ? "چپ" : "راست"} خالی است؛ ${key} همین‌جا ساخته می‌شود.`,
      wrong: explainCompare(key, node.key),
      show() {
        renderTree(treeHost, tree.root, { currentId: current, pathIds: snapshot });
      },
    });
    if (!next) break;
    node = next;
  }
  return { tree, frames };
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
  const { frames } = framesFor(base, task.key);
  const mistakes = await playFrames(ui, frames);
  const after = BST.fromKeys(base);
  after.insert(task.key);
  renderTree(treeHost, after.root, { foundId: after.search(task.key)?.id || null });
  recordTask("insert", task.id, { passed: true, mistakes });
  status.textContent = mistakes
    ? `تمام شد با ${mistakes} خطای میانی. یک بار بدون خطا تکرار کن تا صفحه ثبت شود.`
    : "بدون خطا انجام شد. می‌توانی بروی صفحهٔ بعد.";
  running = false;
}

const only = document.body.dataset.task;
if (only) {
  if (picker) picker.hidden = true;
  run(tasks.find((task) => task.id === only));
} else {
  renderTree(treeHost, BST.fromKeys(base).root);
}
