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

const only = document.body.dataset.challenge;
const visible = only ? challenges.filter((item) => item.id === only) : challenges;
const host = document.querySelector("#challenges");
const summary = document.querySelector("#def-summary");

function paintSummary() {
  const bits = visible.map((item) => {
    const name = visible.length === 1 ? "این درخت" : item.title;
    if (!item.result) return `${name}: هنوز قضاوت نکرده‌ای`;
    if (item.result.passed && item.result.mistakes === 0) return `${name}: درست، صفحه ثبت شد`;
    if (item.result.passed) return `${name}: بالاخره درست شد، ولی اول اشتباه بود`;
    return `${name}: نادرست`;
  });
  summary.textContent = bits.join(" · ");
}

for (const challenge of visible) {
  const card = document.createElement("section");
  card.className = "rounded-2xl border border-line bg-white p-4";
  card.innerHTML = `
    <h3 class="font-semibold">${challenge.title}</h3>
    <p class="mt-1 text-sm leading-7">قبل از نگاه کردن به پایین درخت، بگو این شکل BST است یا نه.</p>
    <div class="mt-3 flex flex-wrap gap-2"></div>
    <p class="feedback mt-3 hidden text-sm leading-7"></p>
    <div class="tree mt-3"></div>
    <p class="inorder mt-2 text-sm text-ink/70"></p>`;
  const tree = card.querySelector(".tree");
  const feedback = card.querySelector(".feedback");
  card.querySelector(".inorder").textContent = `میان‌ترتیب: ${formatInorder(challenge.root)}`;
  renderTree(tree, challenge.root, { compact: true });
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
    compact: true,
    badIds: bad,
    foundId: challenge.valid ? challenge.root.id : null,
  });
  feedback.classList.remove("hidden");
  if (ok && challenge.valid) {
    feedback.className = "feedback mt-3 text-sm leading-7 text-pine";
    const validOk = {
      "valid-balanced": "درست است. برای هر گره، همهٔ کلیدهای زیردرخت چپ کوچک‌تر و همهٔ کلیدهای زیردرخت راست بزرگ‌ترند، و هر دو زیردرخت هم همین قاعده را دارند.",
      skew: "درست است. زنجیرهٔ راست BST است: زیردرخت چپ هر گره تهی است و هر کلید از جدهایش بزرگ‌تر است. مورب بودن فقط جست‌وجو را به درازای زنجیره می‌کشاند.",
    };
    feedback.textContent = validOk[challenge.id] || "درست است. قاعدهٔ BST برای هر گره برقرار است.";
  } else if (ok && !challenge.valid) {
    feedback.className = "feedback mt-3 text-sm leading-7 text-pine";
    feedback.textContent = challenge.id === "duplicate"
      ? "درست است. کلید تکراری ذخیره نمی‌شود. گرهٔ مشخص‌شده با یک جد برابر است و نامساوی اکید را ندارد."
      : "درست است. ۱۲ فرزند راست ۴ است و از ۴ بزرگ‌تر، پس مقایسهٔ فرزند مستقیم ردش نمی‌کند. اما ۱۲ در زیردرخت چپ ۱۰ است و از آن جد بزرگ‌تر است.";
  } else {
    feedback.className = "feedback mt-3 text-sm leading-7 text-clay";
    const validHint = {
      "valid-balanced": "این درخت معتبر است. برای هر گره، کلیدهای زیردرخت چپ کوچک‌تر و کلیدهای زیردرخت راست بزرگ‌ترند.",
      skew: "این یکی معتبر است. مورب بودن اعتبار را عوض نمی‌کند؛ جست‌وجو را کند می‌کند.",
    };
    const invalidHint = {
      grandchild: "این درخت BST نیست. گرهٔ قرمز نسبت به پدر مستقیم درست به نظر می‌رسد، ولی از یک جد بزرگ‌تر است و در زیردرخت چپ او نشسته.",
      duplicate: "این درخت در این درس BST نیست. دو گره کلید برابر دارند و مقایسه سمت را مشخص نمی‌کند.",
    };
    feedback.textContent = challenge.valid
      ? validHint[challenge.id] || "این درخت معتبر است."
      : invalidHint[challenge.id] || "این درخت خاصیت BST را ندارد. به گرهٔ قرمز و جای آن نسبت به جدش نگاه کن.";
  }
  challenge.result = { passed: ok, mistakes: ok ? 0 : 1 };
  recordTask("definition", challenge.id, challenge.result);
  paintSummary();
}

const emptyNote = document.querySelector("#empty-note");
if (emptyNote) {
  emptyNote.textContent = isBST(null)
    ? "درخت تهی یک BST معتبر است. جست‌وجو در آن همان تهی است، چون هیچ گره‌ای برای مقایسه نیست."
    : "";
}
paintSummary();
