import { BST } from "./bst.js";

export function binom(n, k) {
  if (k < 0 || k > n) return 0;
  let value = 1;
  for (let i = 1; i <= k; i += 1) value = (value * (n - k + i)) / i;
  return value;
}

export function exponentialBound(n) {
  return binom(n + 3, 3) / 4;
}

function heaps(keys, visit) {
  const a = keys.slice();
  const c = Array(a.length).fill(0);
  visit(a.slice());
  let i = 0;
  while (i < a.length) {
    if (c[i] < i) {
      const j = i % 2 === 0 ? 0 : c[i];
      [a[i], a[j]] = [a[j], a[i]];
      visit(a.slice());
      c[i] += 1;
      i = 0;
    } else {
      c[i] = 0;
      i += 1;
    }
  }
}

export function enumerateHeights(n) {
  const keys = Array.from({ length: n }, (_, i) => i + 1);
  const histogram = {};
  let count = 0;
  let sumHeight = 0;
  let sumExp = 0;
  heaps(keys, (perm) => {
    const tree = BST.fromKeys(perm);
    const height = tree.height();
    histogram[height] = (histogram[height] || 0) + 1;
    sumHeight += height;
    sumExp += 2 ** height;
    count += 1;
  });
  return {
    count,
    meanHeight: sumHeight / count,
    meanExp: sumExp / count,
    bound: exponentialBound(n),
    histogram,
  };
}

export function sampleHeights(n, trials) {
  const histogram = {};
  let sum = 0;
  for (let trial = 0; trial < trials; trial += 1) {
    const keys = Array.from({ length: n }, (_, i) => i + 1);
    for (let i = keys.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [keys[i], keys[j]] = [keys[j], keys[i]];
    }
    const height = BST.fromKeys(keys).height();
    histogram[height] = (histogram[height] || 0) + 1;
    sum += height;
  }
  return { histogram, mean: sum / trials, trials, floorLog: Math.floor(Math.log2(n)) };
}
