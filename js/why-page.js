import { BST } from "./bst.js";
import { recordTask } from "./progress.js";
import { mountShell } from "./shell.js";
import { renderTree } from "./tree-view.js";
import { mountTex } from "./tex.js";

mountShell({ depth: 1 });
mountTex();

const tree = BST.fromKeys([8, 3, 10]);
const host = document.querySelector("#tree");
const note = document.querySelector("#why-note");
const actions = document.querySelector("#why-actions");
let step = 0;
let mistakes = 0;

const steps = [
  {
    prompt: "کلید ۷ را می‌خواهی. ۷ از ریشهٔ ۸ کوچک‌تر است. کدام زیردرخت را باز می‌کنی؟",
    expect: "left",
    ok: "درست است. ۷ از کلید ۸ کوچک‌تر است، پس فقط زیردرخت چپ باز می‌شود و همهٔ کلیدهای سمت راست، از جمله ۱۰، کنار می‌روند.",
    bad: "سمت راست از ۸ بزرگ‌تر است. ۷ آنجا نیست.",
  },
  {
    prompt: "حالا روی ۳ ایستاده‌ای. ۷ از ۳ بزرگ‌تر است. قدم بعد چیست؟",
    expect: "right",
    ok: "فرزند راست ۳ تهی است. کلیدهای بزرگ‌تر از ۳ فقط آنجا می‌توانستند باشند، پس ۷ در درخت نیست. دو مقایسه به‌جای دیدن همهٔ گره‌ها کافی بود.",
    bad: "۷ از ۳ کوچک‌تر نیست. برگشت به چپ، کلیدهای حتی کوچک‌تر را می‌بیند.",
  },
];

function paint() {
  const root = tree.root;
  const current = step === 0 ? root.id : root.left.id;
  renderTree(host, root, { compact: true, currentId: current, pathIds: step === 0 ? [root.id] : [root.id, root.left.id] });
}

function ask() {
  const frame = steps[step];
  actions.replaceChildren();
  document.querySelector("#why-prompt").textContent = frame.prompt;
  for (const [id, label] of [
    ["left", "زیردرخت چپ"],
    ["right", "زیردرخت راست"],
  ]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "rounded-full border border-line bg-white px-4 py-2 text-sm hover:border-pine";
    button.textContent = label;
    button.addEventListener("click", () => choose(id, button));
    actions.append(button);
  }
}

function choose(id, button) {
  const frame = steps[step];
  for (const item of actions.querySelectorAll("button")) item.disabled = true;
  if (id !== frame.expect) {
    mistakes += 1;
    note.className = "mt-3 text-sm leading-7 text-clay";
    note.textContent = frame.bad;
    button.classList.add("border-clay");
    setTimeout(ask, 700);
    return;
  }
  note.className = "mt-3 text-sm leading-7 text-pine";
  note.textContent = frame.ok;
  step += 1;
  if (step < steps.length) {
    paint();
    setTimeout(ask, 500);
    return;
  }
  actions.replaceChildren();
  recordTask("definition", "why-step", { passed: true, mistakes });
  if (mistakes === 0) note.textContent += " این صفحه ثبت شد.";
  else note.textContent += " یک بار بدون خطا تکرار کن تا صفحه ثبت شود.";
}

paint();
ask();
