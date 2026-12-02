import { BST } from "./bst.js";
import { recordTask } from "./progress.js";
import { SIDES, choiceBox, compareExpect, explainCompare, playFrames } from "./runner.js";
import { mountShell } from "./shell.js";
import { renderTree } from "./tree-view.js";
import { mountTex } from "./tex.js";

mountShell({ depth: 1, active: "search" });
mountTex();

const tasks = [
  {
    id: "letter-g",
    label: "جست‌وجوی G",
    keys: ["E", "C", "H", "A", "D", "F", "I", "B", "G", "J"],
    target: "G",
  },
  {
    id: "letter-k",
    label: "جست‌وجوی K",
    keys: ["E", "C", "H", "A", "D", "F", "I", "B", "G", "J"],
    target: "K",
  },
  {
    id: "number-7",
    label: "جست‌وجوی ۷",
    keys: [8, 3, 10, 1, 6, 14, 4, 7, 13],
    target: 7,
  },
];

const picker = document.querySelector("#task-picker");
const stage = document.querySelector("#stage");
const treeHost = document.querySelector("#tree");
const panel = document.querySelector("#panel");
const status = document.querySelector("#search-status");
const ui = choiceBox(panel);
let running = false;

function searchFrames(root, target) {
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
        renderTree(treeHost, root, { currentId: current, pathIds: snapshotPath, foundId: expect === "eq" ? current : null });
      },
    });
    if (expect === "eq") break;
    const next = expect === "left" ? node.left : node.right;
    if (!next) {
      frames.push({
        prompt: `فرزند ${expect === "left" ? "چپ" : "راست"} وجود ندارد. نتیجهٔ جست‌وجو چیست؟`,
        choices: [{ id: "absent", label: "کلید در درخت نیست" }, { id: "eq", label: "پیدا شد" }],
        expect: "absent",
        ok: "جست‌وجو ناموفق است و تابع None برمی‌گرداند.",
        wrong: { eq: "گره‌ای با این کلید نساختیم.", default: "مسیر تمام شده است." },
        show() {
          renderTree(treeHost, root, { currentId: current, pathIds: snapshotPath });
        },
      });
      break;
    }
    node = next;
  }
  return frames;
}

for (const task of tasks) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "rounded-full border border-line bg-white px-4 py-2 text-sm hover:border-pine";
  button.textContent = task.label;
  button.addEventListener("click", () => start(task, button));
  picker.append(button);
}

async function start(task, button) {
  if (running) return;
  running = true;
  for (const item of picker.querySelectorAll("button")) item.disabled = true;
  button.setAttribute("aria-pressed", "true");
  stage.classList.remove("hidden");
  const tree = BST.fromKeys(task.keys);
  renderTree(treeHost, tree.root);
  const mistakes = await playFrames(ui, searchFrames(tree.root, task.target));
  recordTask("search", task.id, { passed: true, mistakes });
  status.textContent = mistakes === 0
    ? `${task.label}: بدون خطا انجام شد.`
    : `${task.label}: تمام شد، ولی ${mistakes} انتخاب نادرست داشتی. یک بار دیگر بدون خطا حل کن تا مطمئن شوی.`;
  running = false;
  for (const item of picker.querySelectorAll("button")) item.disabled = false;
}
