import { isBST, plainNode, violatingIds } from "./bst.js";
import { recordTask } from "./progress.js";
import { mountShell } from "./shell.js";
import { formatInorder, renderTree } from "./tree-view.js";
import { mountTex } from "./tex.js";

mountShell({ depth: 1, active: "definition" });
mountTex();

const challenges = [
  {
    id: "valid-balanced",
    title: "درخت ۱",
    valid: true,
    root: plainNode(
      8,
      plainNode(3, plainNode(1), plainNode(6, plainNode(4), plainNode(7))),
      plainNode(12, plainNode(10), plainNode(14)),
      "r1",
    ),
  },
  {
    id: "grandchild",
    title: "درخت ۲",
    valid: false,
    root: plainNode(10, plainNode(4, plainNode(2), plainNode(12, null, null, "bad12")), plainNode(15), "r2"),
  },
  {
    id: "skew",
    title: "درخت ۳",
    valid: true,
    root: plainNode(1, null, plainNode(2, null, plainNode(3, null, plainNode(4))), "r3"),
  },
  {
    id: "duplicate",
    title: "درخت ۴",
    valid: false,
    root: plainNode(5, plainNode(2), plainNode(5, null, null, "dup"), "r4"),
  },
];

const host = document.querySelector("#challenges");
const summary = document.querySelector("#def-summary");

function paintSummary() {
  const bits = challenges.map((item) => {
    if (!item.result) return `${item.title}: هنوز جواب ندادی`;
    if (item.result.passed && item.result.mistakes === 0) return `${item.title}: درست`;
    if (item.result.passed) return `${item.title}: بالاخره درست شد، ولی اول اشتباه بود`;
    return `${item.title}: نادرست`;
  });
  summary.textContent = bits.join(" · ");
}

for (const challenge of challenges) {
  const card = document.createElement("section");
  card.className = "rounded-2xl border border-line bg-white p-4";
  card.innerHTML = `
    <h3 class="font-semibold">${challenge.title}</h3>
    <div class="tree mt-2"></div>
    <p class="inorder mt-2 text-sm text-ink/70"></p>
    <div class="mt-3 flex gap-2"></div>
    <p class="feedback mt-3 hidden text-sm leading-7"></p>`;
  const tree = card.querySelector(".tree");
  const feedback = card.querySelector(".feedback");
  card.querySelector(".inorder").textContent = `میان‌ترتیب: ${formatInorder(challenge.root)}`;
  renderTree(tree, challenge.root);
  const actions = card.querySelector("div.mt-3");
  for (const [label, saysValid] of [
    ["BST است", true],
    ["BST نیست", false],
  ]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "rounded-full border border-line px-4 py-2 text-sm hover:border-pine";
    button.textContent = label;
    button.addEventListener("click", () => judge(challenge, saysValid, tree, feedback));
    actions.append(button);
  }
  host.append(card);
}

function judge(challenge, saysValid, tree, feedback) {
  const ok = saysValid === challenge.valid;
  const bad = challenge.valid ? [] : violatingIds(challenge.root);
  renderTree(tree, challenge.root, {
    badIds: bad,
    foundId: challenge.valid ? challenge.root.id : null,
  });
  feedback.classList.remove("hidden");
  if (ok && challenge.valid) {
    feedback.className = "feedback mt-3 text-sm leading-7 text-pine";
    feedback.textContent = "درست است. میان‌ترتیب صعودی است و هیچ گره‌ای در زیردرخت غلط نیست.";
  } else if (ok && !challenge.valid) {
    feedback.className = "feedback mt-3 text-sm leading-7 text-pine";
    feedback.textContent = challenge.id === "duplicate"
      ? "درست است. کلید تکراری در این درس مجاز نیست؛ گرهٔ مشخص‌شده با یک جد برابر است."
      : "درست است. گرهٔ مشخص‌شده در زیردرخت چپ است ولی از جدش بزرگ‌تر است. چک کردن فقط فرزند مستقیم کافی نیست.";
  } else {
    feedback.className = "feedback mt-3 text-sm leading-7 text-clay";
    feedback.textContent = challenge.valid
      ? "این یکی معتبر است. مورب بودن درخت را نامعتبر نمی‌کند؛ فقط جست‌وجو را کند می‌کند."
      : "این درخت خاصیت BST را ندارد. به گرهٔ قرمز و جای آن نسبت به جدش نگاه کن.";
  }
  challenge.result = { passed: ok, mistakes: ok ? 0 : 1 };
  recordTask("definition", challenge.id, challenge.result);
  paintSummary();
}

document.querySelector("#empty-note").textContent = isBST(null)
  ? "درخت تهی معتبر است."
  : "";
paintSummary();
