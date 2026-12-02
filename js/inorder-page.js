import { BST, inorder } from "./bst.js";
import { recordTask } from "./progress.js";
import { mountShell } from "./shell.js";
import { renderTree } from "./tree-view.js";
import { mountTex } from "./tex.js";

mountShell({ depth: 1 });
mountTex();

const tree = BST.fromKeys([4, 2, 6, 1, 3, 5, 7]);
const order = inorder(tree.root);
const host = document.querySelector("#tree");
const note = document.querySelector("#inorder-note");
const sequence = document.querySelector("#inorder-sequence");
const picked = [];
let mistakes = 0;
let done = false;

function nodeByKey(node, key) {
  if (!node) return null;
  if (node.key === key) return node;
  return nodeByKey(node.left, key) || nodeByKey(node.right, key);
}

function paint() {
  const next = done ? null : nodeByKey(tree.root, order[picked.length]);
  renderTree(host, tree.root, {
    compact: true,
    pathIds: picked.map((node) => node.id),
    currentId: next ? next.id : null,
    onSelect: done ? null : choose,
  });
  sequence.textContent = picked.length
    ? picked.map((node) => node.key).join(" ، ")
    : "روی گره زرد کلیک کن.";
}

function choose(node) {
  if (done) return;
  const expectKey = order[picked.length];
  if (node.key !== expectKey) {
    mistakes += 1;
    note.className = "mt-3 text-sm leading-7 text-clay";
    note.textContent = `نوبت ${expectKey} است. میان‌ترتیب اول همهٔ زیردرخت چپ را می‌نویسد، بعد خود گره، بعد همهٔ راست.`;
    recordTask("definition", "inorder", { passed: false, mistakes: 1 });
    return;
  }
  picked.push(node);
  note.className = "mt-3 text-sm leading-7 text-pine";
  note.textContent = picked.length === order.length ? "" : `${node.key} سر جایش نشست.`;
  if (picked.length === order.length) {
    done = true;
    const sorted = picked.every((node, index) => index === 0 || node.key > picked[index - 1].key);
    note.textContent = sorted
      ? "دنباله اکیداً صعودی است: ۱ تا ۷. با کلیدهای یکتا، BST بودن و اکیداً صعودی بودن میان‌ترتیب هم‌ارزند."
      : "دنباله مرتب نشد.";
    if (mistakes === 0) note.textContent += " این صفحه ثبت شد.";
    else note.textContent += " ترتیب را فهمیدی، ولی یک کلیک غلط داشتی. یک بار بدون خطا تکرار کن تا صفحه ثبت شود.";
    recordTask("definition", "inorder", { passed: true, mistakes });
  }
  paint();
}

paint();
