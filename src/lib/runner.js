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
