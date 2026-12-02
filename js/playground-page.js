import { BST, inorder } from "./bst.js";
import { choiceBox, playFrames, SIDES, compareExpect, explainCompare } from "./runner.js";
import { mountShell } from "./shell.js";
import { renderTree } from "./tree-view.js";
import { mountTex } from "./tex.js";

mountShell({ depth: 1, active: "playground" });
mountTex();

const tree = BST.fromKeys([8, 3, 10, 1, 6, 14]);
const host = document.querySelector("#tree");
const order = document.querySelector("#order");
const panel = document.querySelector("#panel");
panel.hidden = true;
const ui = choiceBox(panel);
const keyInput = document.querySelector("#key");
let busy = false;

function refresh(options) {
  renderTree(host, tree.root, options);
  const keys = inorder(tree.root);
  order.textContent = keys.length ? keys.join(" ، ") : "درخت خالی است.";
}

function numberKey() {
  const value = Number(keyInput.value);
  if (!Number.isFinite(value)) return null;
  return value;
}

document.querySelector("#insert").addEventListener("click", () => operate("insert"));
document.querySelector("#search").addEventListener("click", () => operate("search"));
document.querySelector("#remove").addEventListener("click", () => operate("delete"));
document.querySelector("#clear").addEventListener("click", () => {
  tree.root = null;
  refresh();
});

async function operate(kind) {
  if (busy) return;
  const key = numberKey();
  if (key === null) return;
  panel.hidden = false;
  busy = true;
  if (kind === "insert") await runInsert(key);
  else if (kind === "search") await runSearch(key);
  else await runDelete(key);
  busy = false;
}

async function runSearch(key) {
  if (!tree.root) {
    refresh();
    return;
  }
  const frames = [];
  let node = tree.root;
  const path = [];
  while (node) {
    path.push(node.id);
    const expect = compareExpect(key, node.key);
    const current = node.id;
    const snapshot = [...path];
    frames.push({
      prompt: `جست‌وجوی ${key} در گره ${node.key}.`,
      choices: SIDES,
      expect,
      ok: explainCompare(key, node.key)[expect],
      wrong: explainCompare(key, node.key),
      show() {
        renderTree(host, tree.root, { currentId: current, pathIds: snapshot, foundId: expect === "eq" ? current : null });
      },
    });
    if (expect === "eq") break;
    const next = expect === "left" ? node.left : node.right;
    if (!next) {
      frames.push({
        prompt: "ادامهٔ مسیر وجود ندارد.",
        choices: [{ id: "absent", label: "پیدا نشد" }],
        expect: "absent",
        ok: "کلید در درخت نیست.",
        wrong: { default: "مسیر به برگ ختم شده است." },
        show() {
          renderTree(host, tree.root, { currentId: current, pathIds: snapshot });
        },
      });
    }
    node = next;
  }
  await playFrames(ui, frames);
  refresh();
}

async function runInsert(key) {
  if (tree.search(key)) {
    await runSearch(key);
    return;
  }
  if (!tree.root) {
    tree.insert(key);
    refresh({ foundId: tree.root.id });
    return;
  }
  const frames = [];
  let node = tree.root;
  const path = [];
  while (node) {
    path.push(node.id);
    const expect = compareExpect(key, node.key);
    const current = node.id;
    const snapshot = [...path];
    frames.push({
      prompt: `درج ${key}؛ مقایسه با ${node.key}.`,
      choices: SIDES,
      expect,
      ok: explainCompare(key, node.key)[expect],
      wrong: explainCompare(key, node.key),
      show() {
        renderTree(host, tree.root, { currentId: current, pathIds: snapshot });
      },
    });
    node = expect === "left" ? node.left : node.right;
  }
  await playFrames(ui, frames);
  tree.insert(key);
  refresh({ foundId: tree.search(key)?.id });
}

async function runDelete(key) {
  const node = tree.search(key);
  if (!node) {
    await runSearch(key);
    return;
  }
  const count = Number(Boolean(node.left)) + Number(Boolean(node.right));
  const frames = [
    {
      prompt: `حذف ${key}. چند فرزند مستقیم دارد؟`,
      choices: [
        { id: "0", label: "۰" },
        { id: "1", label: "۱" },
        { id: "2", label: "۲" },
      ],
      expect: String(count),
      ok: "تشخیص حالت درست بود.",
      wrong: { default: "فقط فرزند چپ و راستِ خود گره را بشمار." },
      show() {
        renderTree(host, tree.root, { currentId: node.id, foundId: node.id });
      },
    },
  ];
  await playFrames(ui, frames);
  tree.delete(key);
  refresh();
}

refresh();
