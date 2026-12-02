import { enumerateHeights, sampleHeights } from "./average-math.js";
import { recordTask } from "./progress.js";
import { mountShell } from "./shell.js";
import { mountTex, setMath } from "./tex.js";

mountShell({ depth: 1, active: "average" });
mountTex();

const checks = [
  {
    id: "mu",
    answer: "b",
    ok: "$\\mu$ همان امید ارتفاع روی همهٔ جایگشت‌های هم‌احتمال است.",
    bad: "$n!$ مخرج است چون هر جایگشت یک درخت می‌سازد، حتی اگر شکل بعضی درخت‌ها یکی باشد.",
  },
  {
    id: "jensen",
    answer: "a",
    ok: "چون $2^x$ محدب است، تابعِ امید از امیدِ تابع بزرگ‌تر نمی‌شود.",
    bad: "جهت نابرابری برای تابع محدب این است: $f(\\mathbb{E}[X]) \\le \\mathbb{E}[f(X)]$.",
  },
  {
    id: "rank",
    answer: "b",
    ok: "رتبهٔ $i$ یعنی $i-1$ کلید کوچک‌تر وجود دارد و همه در چپ می‌نشینند.",
    bad: "خود ریشه جزو زیردرخت چپ نیست.",
  },
];

for (const check of checks) {
  const form = document.querySelector(`#check-${check.id}`);
  if (!form) continue;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const picked = new FormData(form).get("answer");
    const passed = picked === check.answer;
    const note = form.querySelector("[data-note]");
    note.className = `mt-3 text-sm leading-7 ${passed ? "text-pine" : "text-clay"}`;
    setMath(note, passed ? check.ok : check.bad);
    recordTask("average", check.id, { passed, mistakes: passed ? 0 : 1 });
  });
}

function fillTable() {
  const body = document.querySelector("#enum-body");
  if (!body) return;
  body.replaceChildren();
  for (let n = 1; n <= 6; n += 1) {
    const row = enumerateHeights(n);
    const tr = document.createElement("tr");
    tr.innerHTML = `<td class="px-3 py-2 ltr">${n}</td><td class="px-3 py-2 ltr">${row.count}</td><td class="px-3 py-2 ltr">${row.meanHeight.toFixed(3)}</td><td class="px-3 py-2 ltr">${row.meanExp.toFixed(3)}</td><td class="px-3 py-2 ltr">${row.bound.toFixed(3)}</td>`;
    body.append(tr);
  }
}

document.querySelector("#enumerate")?.addEventListener("click", fillTable);
fillTable();

document.querySelector("#sample")?.addEventListener("click", () => {
  drawSample();
  recordTask("average", "sample", { passed: true, mistakes: 0 });
});
drawSample();

function drawSample() {
  const host = document.querySelector("#hist");
  if (!host) return;
  const result = sampleHeights(32, 400);
  host.replaceChildren();
  const heights = Object.keys(result.histogram).map(Number).sort((a, b) => a - b);
  const max = Math.max(...Object.values(result.histogram));
  for (const height of heights) {
    const count = result.histogram[height];
    const row = document.createElement("div");
    row.className = "grid grid-cols-[2rem_1fr_2.5rem] items-center gap-2 text-xs";
    row.innerHTML = `<span>${height}</span><span class="h-3 rounded bg-pine" style="width:${Math.max(6, (count / max) * 100)}%"></span><span>${count}</span>`;
    host.append(row);
  }
  setMath(
    document.querySelector("#sample-note"),
    `میانگین این ${result.trials} درخت حدود ${result.mean.toFixed(2)} است. $\\lfloor \\lg 32 \\rfloor = ${result.floorLog}$ و بدترین حالت $31$ است. جرم نمودار نزدیک لگاریتم جمع شده، نه نزدیک $n$.`,
  );
}
