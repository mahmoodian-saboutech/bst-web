const KEY = "aut-bst-guide-seen-v1";

const STEPS = [
  {
    title: "جست‌وجو بدون ورق زدن همهٔ داده‌ها",
    body: "در درخت جست‌وجو هر مقایسه یک شاخه را کنار می‌گذارد. در هر صفحه خودت همان تصمیم را می‌گیری و همان‌جا می‌بینی درست بوده یا نه.",
  },
  {
    title: "پایین صفحه، قبلی و بعدی",
    body: "هر دو دکمه همیشه بازند. درصد بالای صفحه، سهم صفحه‌هایی است که بدون خطا حل کرده‌ای، نه صفحه‌هایی که فقط دیدی.",
  },
  {
    title: "پرسش از هوش مصنوعی",
    body: "دکمهٔ آبی گوشهٔ بالای نوار، متن همین صفحه را به AvalAI، GapGPT و چند دستیار دیگر می‌سپارد.",
    target: ".page-tools-ai",
  },
];

export function mountGuide() {
  if (document.querySelector(".guide")) return;
  try {
    if (localStorage.getItem(KEY) === "1") return;
    localStorage.setItem(KEY, "1");
  } catch {
    return;
  }

  const card = document.createElement("div");
  card.className = "guide";
  card.setAttribute("role", "dialog");
  card.setAttribute("aria-modal", "false");
  card.setAttribute("aria-labelledby", "guide-title");
  card.innerHTML = `
    <p class="guide-kicker"></p>
    <h2 id="guide-title"></h2>
    <p class="guide-body"></p>
    <div class="guide-actions">
      <button type="button" class="guide-next">بعدی</button>
      <button type="button" class="guide-skip">رد کردن</button>
    </div>`;
  const main = document.querySelector("main");
  if (main) main.prepend(card);
  else document.body.append(card);

  const kicker = card.querySelector(".guide-kicker");
  const title = card.querySelector("#guide-title");
  const body = card.querySelector(".guide-body");
  const next = card.querySelector(".guide-next");
  let index = 0;

  const close = () => {
    document.querySelector(".guide-target")?.classList.remove("guide-target");
    card.remove();
  };

  const paint = () => {
    document.querySelector(".guide-target")?.classList.remove("guide-target");
    const step = STEPS[index];
    kicker.textContent = `${index + 1} از ${STEPS.length}`;
    title.textContent = step.title;
    body.textContent = step.body;
    next.textContent = index === STEPS.length - 1 ? "شروع کنیم" : "بعدی";
    if (step.target) document.querySelector(step.target)?.classList.add("guide-target");
  };

  next.addEventListener("click", () => {
    if (index === STEPS.length - 1) close();
    else {
      index += 1;
      paint();
    }
  });
  card.querySelector(".guide-skip").addEventListener("click", close);
  paint();
}
