import { isBST, plainNode } from "./bst.js";
import { recordTask } from "./progress.js";
import { mountShell } from "./shell.js";
import { mountTex } from "./tex.js";

mountShell({ depth: 1, active: "practice" });
mountTex();

const nodes = [
  { id: "A", x: 50, y: 10 },
  { id: "B", x: 32, y: 30 },
  { id: "C", x: 70, y: 30 },
  { id: "D", x: 18, y: 52 },
  { id: "E", x: 42, y: 52 },
  { id: "F", x: 84, y: 52 },
  { id: "G", x: 54, y: 76 },
];
const edges = [
  ["A", "B"],
  ["A", "C"],
  ["B", "D"],
  ["B", "E"],
  ["C", "F"],
  ["E", "G"],
];
const keys = [6, 22, 9, 14, 13, 1, 8];
const solution = { D: 1, B: 6, E: 8, G: 9, A: 13, C: 14, F: 22 };
const values = Object.fromEntries(nodes.map((node) => [node.id, null]));
let selected = "A";
let fails = 0;
let revealed = false;

const stage = document.querySelector("#shape");
const chips = document.querySelector("#chips");
const note = document.querySelector("#practice-note");

function paint() {
  stage.replaceChildren();
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("class", "absolute inset-0 h-full w-full");
  const at = Object.fromEntries(nodes.map((node) => [node.id, node]));
  for (const [from, to] of edges) {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", at[from].x);
    line.setAttribute("y1", at[from].y);
    line.setAttribute("x2", at[to].x);
    line.setAttribute("y2", at[to].y);
    line.setAttribute("stroke", "#b7ad9c");
    line.setAttribute("stroke-width", "1.2");
    svg.append(line);
  }
  stage.append(svg);
  for (const node of nodes) {
    const button = document.createElement("button");
    button.type = "button";
    button.style.left = `${node.x}%`;
    button.style.top = `${node.y}%`;
    button.className = `absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 bg-white text-sm font-semibold ${
      selected === node.id ? "border-pine" : "border-ink"
    }`;
    button.textContent = values[node.id] ?? "•";
    button.setAttribute("aria-label", `جایگاه ${node.id}`);
    button.addEventListener("click", () => {
      selected = node.id;
      paint();
    });
    stage.append(button);
  }
}

function paintChips() {
  chips.replaceChildren();
  for (const key of keys) {
    const used = Object.values(values).includes(key);
    const button = document.createElement("button");
    button.type = "button";
    button.disabled = used;
    button.className = "rounded-full border border-line bg-white px-3 py-1 text-sm disabled:opacity-40";
    button.textContent = String(key);
    button.addEventListener("click", () => {
      values[selected] = key;
      paint();
      paintChips();
    });
    chips.append(button);
  }
}

document.querySelector("#clear").addEventListener("click", () => {
  for (const id of Object.keys(values)) values[id] = null;
  revealed = false;
  paint();
  paintChips();
  note.textContent = "جایگاه روشن را انتخاب کن و بعد یکی از عددها را بگذار.";
});

document.querySelector("#check").addEventListener("click", () => {
  if (Object.values(values).some((value) => value === null)) {
    note.className = "mt-3 text-sm leading-7 text-clay";
    note.textContent = "هنوز بعضی جایگاه‌ها خالی‌اند.";
    return;
  }
  const byId = Object.fromEntries(nodes.map((node) => [node.id, null]));
  const build = (id) => {
    const node = nodes.find((item) => item.id === id);
    const left = edges.find((edge) => edge[0] === id && node && edge[1] && isLeft(id, edge[1]));
    const right = edges.find((edge) => edge[0] === id && isRight(id, edge[1]));
    return plainNode(values[id], left ? build(left[1]) : null, right ? build(right[1]) : null, id);
  };
  const root = build("A");
  const passed = isBST(root) && !revealed;
  if (isBST(root) && revealed) {
    note.className = "mt-3 text-sm leading-7 text-clay";
    note.textContent = "درست است، ولی پاسخ را دیده بودی. پاک کن و یک بار بدون دیدن جواب بساز تا این تمرین برایت ثبت شود.";
    recordTask("practice", "skeleton", { passed: false, mistakes: fails, revealed: true });
    return;
  }
  if (!isBST(root)) {
    fails += 1;
    note.className = "mt-3 text-sm leading-7 text-clay";
    note.textContent = fails < 3
      ? "این جایگذاری BST نیست. میان‌ترتیب این اسکلت باید صعودی باشد."
      : "راهنما: از چپ‌ترین برگ به راست، کلیدها باید ۱، ۶، ۸، ۹، ۱۳، ۱۴، ۲۲ شوند. خودِ عدد هر گره را هنوز نگذار؛ ترتیب جایگاه‌ها را پیدا کن.";
    recordTask("practice", "skeleton", { passed: false, mistakes: fails });
    return;
  }
  note.className = "mt-3 text-sm leading-7 text-pine";
  note.textContent = "درست است. برای این شکل فقط همین یک جایگذاری وجود دارد، چون میان‌ترتیب جایگاه‌ها ثابت است.";
  recordTask("practice", "skeleton", { passed: true, mistakes: 0, revealed: false });
});

document.querySelector("#reveal").addEventListener("click", () => {
  revealed = true;
  for (const [id, key] of Object.entries(solution)) values[id] = key;
  paint();
  paintChips();
  note.className = "mt-3 text-sm leading-7 text-clay";
  note.textContent = "پاسخ نشان داده شد. اگر می‌خواهی تمرین برایت «یاد گرفته» شود، پاک کن و خودت دوباره بساز.";
  recordTask("practice", "skeleton", { passed: false, mistakes: fails, revealed: true });
});

function isLeft(parent, child) {
  const a = nodes.find((node) => node.id === parent);
  const b = nodes.find((node) => node.id === child);
  return b.x < a.x;
}
function isRight(parent, child) {
  return !isLeft(parent, child);
}

paint();
paintChips();
