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

function paint() {
  renderTree(host, tree.root, {
    pathIds: picked.map((node) => node.id),
    onSelect: done ? null : choose,
  });
  sequence.textContent = picked.length ? picked.map((node) => node.key).join(" ، ") : "هنوز گره‌ای را انتخاب نکرده‌ای.";
}

function choose(node) {
  if (done) return;
  const expectKey = order[picked.length];
  if (node.key !== expectKey) {
    mistakes += 1;
    note.className = "mt-3 text-sm leading-7 text-clay";
    note.textContent = `نوبت ${expectKey} است. میان‌ترتیب یعنی اول همهٔ زیردرخت چپ، بعد خود گره، بعد راست.`;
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
      ? "دنباله صعودی است: ۱ تا ۷. پس این شکل، با همین کلیدها، یک BST است."
      : "دنباله مرتب نشد.";
    if (mistakes === 0) note.textContent += " این صفحه ثبت شد.";
    else note.textContent += " ترتیب را فهمیدی، ولی یک کلیک غلط داشتی. یک بار بدون خطا تکرار کن تا صفحه ثبت شود.";
    recordTask("definition", "inorder", { passed: true, mistakes });
  }
  paint();
}

paint();
