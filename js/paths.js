export function hrefTo(depth, sitePath) {
  if (depth === 0) return sitePath;
  if (sitePath.startsWith("lesson/")) return sitePath.slice("lesson/".length);
  return `../${sitePath}`;
}
