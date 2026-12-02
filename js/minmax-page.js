import { BST } from "./bst.js";
import { recordTask } from "./progress.js";
import { mountShell } from "./shell.js";
import { renderTree } from "./tree-view.js";
import { mountTex } from "./tex.js";

mountShell({ depth: 1, active: "minmax" });
mountTex();

const tree = BST.fromKeys([28, 20, 34, 17, 25, 30, 70, 19, 22, 32, 50]);
const host = document.querySelector("#tree");
const note = document.querySelector("#minmax-note");
const watch = document.querySelector("#watch");
let phase = "min";
let mistakes = 0;
const minNode = tree.minNode();
const maxNode = tree.maxNode();

function paint(currentId) {
  renderTree(host, tree.root, {
    currentId,
    foundId: phase === "done" ? maxNode.id : phase === "max" ? minNode.id : null,
    onSelect: phase === "done" ? null : onPick,
  });
}

function onPick(node) {
  const target = phase === "min" ? minNode : maxNode;
  if (node.id !== target.id) {
    mistakes += 1;
    note.className = "mt-3 text-sm leading-7 text-clay";
    note.textContent = phase === "min"
      ? `${node.key} کمینه نیست. از ریشه همیشه به چپ برو تا فرزندی در چپ نماند.`
      : `${node.key} بیشینه نیست. از ریشه همیشه به راست برو.`;
    return;
  }
  note.className = "mt-3 text-sm leading-7 text-pine";
  if (phase === "min") {
    note.textContent = `${node.key} چپ‌ترین گره و کمینه است. حالا بزرگ‌ترین کلید را انتخاب کن.`;
    phase = "max";
    paint(node.id);
    return;
  }
  phase = "done";
  note.textContent = `${node.key} راست‌ترین گره و بیشینه است. هر دو را درست پیدا کردی${mistakes ? `، بعد از ${mistakes} انتخاب نادرست` : ""}.`;
  recordTask("minmax", "click-ends", { passed: true, mistakes });
  paint(node.id);
  watch.disabled = false;
}

paint(null);
note.textContent = "روی کوچک‌ترین کلید کلیک کن.";

watch.addEventListener("click", async () => {
  const walk = [];
  let node = tree.root;
  while (node) {
    walk.push(node.id);
    node = node.left;
  }
  for (const id of walk) {
    renderTree(host, tree.root, { currentId: id, pathIds: walk, foundId: id === minNode.id ? id : null });
    await wait(450);
  }
  const right = [];
  node = tree.root;
  while (node) {
    right.push(node.id);
    node = node.right;
  }
  for (const id of right) {
    renderTree(host, tree.root, { currentId: id, pathIds: right, foundId: id === maxNode.id ? id : null });
    await wait(450);
  }
});

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
