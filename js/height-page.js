import { BST, heightOf } from "./bst.js";
import { recordTask } from "./progress.js";
import { mountShell } from "./shell.js";
import { renderTree } from "./tree-view.js";
import { mountTex, setMath } from "./tex.js";

mountShell({ depth: 1, active: "height" });
mountTex();

const sortedHost = document.querySelector("#sorted-tree");
const shortHost = document.querySelector("#short-tree");
const sortedMeta = document.querySelector("#sorted-meta");
const shortMeta = document.querySelector("#short-meta");
const n = 7;
const lower = Math.floor(Math.log2(n));
if (sortedHost && shortHost) {
  const sorted = BST.fromKeys([1, 2, 3, 4, 5, 6, 7]);
  const short = BST.fromKeys([4, 2, 6, 1, 3, 5, 7]);
  renderTree(sortedHost, sorted.root, { dy: 20, dx: 36, radius: 9, pad: 12 });
  renderTree(shortHost, short.root, { compact: true });
  setMath(sortedMeta, `درج ۱ تا ۷. ارتفاع = ${sorted.height()} و کران بالا $n-1 = ${n - 1}$.`.replace(
    String(sorted.height()),
    `$${sorted.height()}$`,
  ));
  setMath(shortMeta, `درج ۴، ۲، ۶، ۱، ۳، ۵، ۷. ارتفاع = ${short.height()} و کران پایین $\\lfloor \\lg ${n} \\rfloor = ${lower}$.`.replace(
    String(short.height()),
    `$${short.height()}$`,
  ));
}

const form = document.querySelector("#perm-form");
const permInput = document.querySelector("#perm");
const permNote = document.querySelector("#perm-note");
const permTree = document.querySelector("#perm-tree");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const parts = permInput.value
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .split(/[^\d]+/)
    .filter(Boolean)
    .map(Number);
  const expected = [1, 2, 3, 4, 5, 6, 7];
  const same =
    parts.length === 7 && expected.every((key) => parts.includes(key)) && new Set(parts).size === 7;
  if (!same) {
    permNote.className = "mt-3 text-sm leading-7 text-clay";
    permNote.textContent = "باید جایگشتی از ۱ تا ۷ باشد؛ هر عدد دقیقاً یک بار.";
    recordTask("height", "short-perm", { passed: false, mistakes: 1 });
    return;
  }
  const tree = BST.fromKeys(parts);
  renderTree(permTree, tree.root);
  const height = heightOf(tree.root);
  const passed = height === lower;
  permNote.className = `mt-3 text-sm leading-7 ${passed ? "text-pine" : "text-clay"}`;
  setMath(
    permNote,
    passed
      ? `ارتفاع $${height}$ است و به کران پایین رسیده. عنصر میانیِ بازه باید زودتر در ریشه بنشیند.`.replace("$$", "$")
      : `ارتفاع $${height}$ است، ولی $\\lfloor \\lg 7 \\rfloor = ${lower}$. ریشه را نزدیک میانه بگیر و برای هر زیردرخت هم همین کار را بکن.`.replace("$$", "$"),
  );
  recordTask("height", "short-perm", { passed, mistakes: passed ? 0 : 1 });
});

const tableForm = document.querySelector("#table-form");
tableForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(tableForm);
  const answers = ["insert", "find", "delete"].map((name) => data.get(name));
  const passed = answers.every((value) => value === "h");
  const note = document.querySelector("#table-note");
  note.className = `mt-3 text-sm leading-7 ${passed ? "text-pine" : "text-clay"}`;
  setMath(
    note,
    passed
      ? "درست است. هر سه عمل در BST از مرتبهٔ ارتفاع‌اند، نه لزوماً لگاریتم."
      : "ستون BST برای درج، جست‌وجو و حذف $O(h)$ است. $O(\\log n)$ فقط وقتی درست است که خود ارتفاع لگاریتمی باشد.",
  );
  recordTask("height", "table", { passed, mistakes: passed ? 0 : 1 });
});

document.querySelector("#count-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = document.querySelector("#count-input").value
    .trim()
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit));
  const passed = value === "4";
  const note = document.querySelector("#count-note");
  note.className = `mt-3 text-sm leading-7 ${passed ? "text-pine" : "text-clay"}`;
  setMath(
    note,
    passed
      ? "درست است: برای $n = 3$، دو یال داریم و هر کدام چپ یا راست است؛ $4 = 2^{3-1}$."
      : "برای $n = 3$ درخت باید یک مسیر سه‌گرهی باشد. یال اول دو حالت و یال دوم هم دو حالت دارد.",
  );
  recordTask("height", "count-n3", { passed, mistakes: passed ? 0 : 1 });
});
