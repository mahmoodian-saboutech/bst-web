import { inorder } from "./bst.js";

export function renderTree(host, root, options = {}) {
  const {
    currentId = null,
    pathIds = [],
    badIds = [],
    foundId = null,
    onSelect = null,
  } = options;
  host.replaceChildren();
  host.classList.add("tree-scroll");
  if (!root) {
    const empty = document.createElement("p");
    empty.className = "rounded-xl border border-dashed border-line px-4 py-8 text-center text-sm text-ink/60";
    empty.textContent = "درخت خالی است.";
    host.append(empty);
    return;
  }

  const placed = [];
  let cursor = 0;
  const walk = (node, depth) => {
    if (!node) return;
    walk(node.left, depth + 1);
    placed.push({ node, x: cursor, depth });
    cursor += 1;
    walk(node.right, depth + 1);
  };
  walk(root, 0);

  const compact = options.compact === true;
  const dx = options.dx ?? (compact ? 48 : 54);
  const dy = options.dy ?? (compact ? 46 : 56);
  const radius = options.radius ?? (compact ? 16 : 20);
  const pad = options.pad ?? (compact ? 20 : 22);
  const maxDepth = Math.max(...placed.map((item) => item.depth));
  const width = pad * 2 + Math.max(cursor - 1, 0) * dx;
  const height = pad * 2 + maxDepth * dy;
  const pos = new Map(
    placed.map((item) => [
      item.node.id,
      { x: pad + item.x * dx, y: pad + item.depth * dy },
    ]),
  );

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", `0 0 ${Math.max(width, 80)} ${height + 8}`);
  svg.setAttribute("width", String(Math.max(width, 80)));
  svg.setAttribute("height", String(height + 8));
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", `درخت با میان‌ترتیب ${inorder(root).join("، ")}`);

  const path = new Set(pathIds);
  const bad = new Set(badIds);

  const drawEdge = (from, to) => {
    if (!from || !to) return;
    const a = pos.get(from.id);
    const b = pos.get(to.id);
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", a.x);
    line.setAttribute("y1", a.y);
    line.setAttribute("x2", b.x);
    line.setAttribute("y2", b.y);
    const hot = path.has(from.id) && path.has(to.id);
    line.setAttribute("stroke", hot ? "#0071e3" : "#c5c9d6");
    line.setAttribute("stroke-width", hot ? "3" : "2");
    svg.append(line);
  };

  const walkEdges = (node) => {
    if (!node) return;
    if (node.left) drawEdge(node, node.left);
    if (node.right) drawEdge(node, node.right);
    walkEdges(node.left);
    walkEdges(node.right);
  };
  walkEdges(root);

  for (const item of placed) {
    const { node } = item;
    const point = pos.get(node.id);
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    if (onSelect) {
      group.setAttribute("class", "node-hit");
      group.setAttribute("tabindex", "0");
      group.setAttribute("role", "button");
      group.setAttribute("aria-label", `گره ${node.key}`);
      const select = () => onSelect(node);
      group.addEventListener("click", select);
      group.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select();
        }
      });
    }
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("class", "node-ring");
    circle.setAttribute("cx", point.x);
    circle.setAttribute("cy", point.y);
    circle.setAttribute("r", radius);
    let fill = "#fffdf8";
    let stroke = "#1b2430";
    if (bad.has(node.id)) {
      fill = "#ffe4e6";
      stroke = "#be123c";
    } else if (foundId === node.id) {
      fill = "#d1fae5";
      stroke = "#047857";
    } else if (currentId === node.id) {
      fill = "#fde68a";
      stroke = "#b45309";
    } else if (path.has(node.id)) {
      fill = "#e4f2ef";
      stroke = "#0e5c55";
    }
    circle.setAttribute("fill", fill);
    circle.setAttribute("stroke", stroke);
    circle.setAttribute("stroke-width", "2.5");
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", point.x);
    text.setAttribute("y", point.y + 5);
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("font-size", "15");
    text.setAttribute("font-family", "Vazirmatn, Tahoma, sans-serif");
    text.setAttribute("fill", "#1b2430");
    text.textContent = String(node.key);
    group.append(circle, text);
    svg.append(group);
  }
  host.append(svg);
}

export function formatInorder(root) {
  const keys = inorder(root);
  if (keys.length === 0) return "—";
  return keys.join(" ، ");
}
