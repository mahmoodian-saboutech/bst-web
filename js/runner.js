export function choiceBox(host) {
  const box = document.createElement("div");
  box.className = "sticky bottom-24 z-20 mt-4 rounded-2xl border border-line bg-white p-4 shadow-sm";
  const prompt = document.createElement("p");
  prompt.className = "text-sm font-semibold leading-7";
  const actions = document.createElement("div");
  actions.className = "mt-3 flex flex-wrap gap-2";
  const note = document.createElement("p");
  note.className = "mt-3 hidden rounded-xl px-3 py-2 text-sm leading-7";
  box.append(prompt, actions, note);
  host.append(box);

  return {
    clear() {
      note.className = "mt-3 hidden rounded-xl px-3 py-2 text-sm leading-7";
      note.textContent = "";
    },
    ask(text, choices) {
      prompt.textContent = text;
      actions.replaceChildren();
      return new Promise((resolve) => {
        for (const choice of choices) {
          const button = document.createElement("button");
          button.type = "button";
          button.className =
            "choice rounded-full border border-line bg-paper px-4 py-2 text-sm hover:border-pine hover:bg-moss";
          button.textContent = choice.label;
          button.addEventListener("click", () => {
            for (const item of actions.querySelectorAll("button")) item.disabled = true;
            resolve(choice.id);
          });
          actions.append(button);
        }
      });
    },
    tell(text, tone) {
      note.classList.remove("hidden");
      note.className = `mt-3 rounded-xl px-3 py-2 text-sm leading-7 ${
        tone === "ok" ? "bg-moss text-pine" : "bg-orange-50 text-clay"
      }`;
      note.textContent = text;
    },
  };
}

export async function playFrames(ui, frames) {
  let mistakes = 0;
  for (let index = 0; index < frames.length; index += 1) {
    const frame = frames[index];
    frame.show?.();
    ui.clear();
    while (true) {
      const answer = await ui.ask(`گام ${index + 1} از ${frames.length}. ${frame.prompt}`, frame.choices);
      if (answer === frame.expect) {
        ui.tell(frame.ok, "ok");
        break;
      }
      mistakes += 1;
      ui.tell(frame.wrong[answer] || frame.wrong.default, "bad");
    }
  }
  return mistakes;
}

export const SIDES = [
  { id: "left", label: "برو به چپ" },
  { id: "right", label: "برو به راست" },
  { id: "eq", label: "همین گره است" },
];

export function compareExpect(target, key) {
  if (target === key) return "eq";
  return target < key ? "left" : "right";
}

export function explainCompare(target, key) {
  return {
    eq:
      target === key
        ? "درست است؛ کلیدها برابرند."
        : `کلید هدف ${target} با ${key} برابر نیست.`,
    left:
      target < key
        ? `${target} از ${key} کوچک‌تر است، پس فقط زیردرخت چپ ممکن است آن را داشته باشد.`
        : `${target} از ${key} کوچک‌تر نیست؛ رفتن به چپ ترتیب درخت را نقض می‌کند.`,
    right:
      target > key
        ? `${target} از ${key} بزرگ‌تر است، پس جست‌وجو در زیردرخت راست ادامه پیدا می‌کند.`
        : `${target} از ${key} بزرگ‌تر نیست؛ رفتن به راست غلط است.`,
    default: "این انتخاب با مقایسهٔ کلیدها نمی‌خواند.",
  };
}
