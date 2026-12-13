import { TreeDeciduousIcon } from "lucide-react";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { cn } from "@/lib/utils";
import { inorder } from "../lib/bst.js";

export function TreeView({
  root,
  currentId = null,
  pathIds = [],
  badIds = [],
  foundId = null,
  onSelect = null,
  compact = false,
  dx,
  dy,
  radius,
  pad,
  className = "mt-3",
}) {
  if (!root) {
    return (
      <Empty className={cn("tree-scroll border border-dashed", className)}>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <TreeDeciduousIcon />
          </EmptyMedia>
          <EmptyTitle>درخت خالی است</EmptyTitle>
          <EmptyDescription>هنوز گره‌ای برای نمایش نیست.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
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

  const stepX = dx ?? (compact ? 48 : 54);
  const stepY = dy ?? (compact ? 46 : 56);
  const r = radius ?? (compact ? 16 : 20);
  const padding = pad ?? (compact ? 20 : 22);
  const maxDepth = Math.max(...placed.map((item) => item.depth));
  const width = padding * 2 + Math.max(cursor - 1, 0) * stepX;
  const height = padding * 2 + maxDepth * stepY;
  const pos = new Map(
    placed.map((item) => [
      item.node.id,
      { x: padding + item.x * stepX, y: padding + item.depth * stepY },
    ]),
  );

  const path = new Set(pathIds);
  const bad = new Set(badIds);
  const edges = [];
  const walkEdges = (node) => {
    if (!node) return;
    if (node.left) edges.push([node, node.left]);
    if (node.right) edges.push([node, node.right]);
    walkEdges(node.left);
    walkEdges(node.right);
  };
  walkEdges(root);

  return (
    <div className={cn("tree-scroll w-full overflow-x-auto", className)}>
      <svg
        viewBox={`0 0 ${Math.max(width, 80)} ${height + 8}`}
        width={Math.max(width, 80)}
        height={height + 8}
        role="img"
        aria-label={`درخت با میان‌ترتیب ${inorder(root).join("، ")}`}
        className="mx-auto block max-w-full"
      >
        {edges.map(([from, to]) => {
          const a = pos.get(from.id);
          const b = pos.get(to.id);
          const hot = path.has(from.id) && path.has(to.id);
          return (
            <line
              key={`${from.id}-${to.id}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={hot ? "#0071e3" : "#c5c9d6"}
              strokeWidth={hot ? 3 : 2}
            />
          );
        })}
        {placed.map(({ node }) => {
          const point = pos.get(node.id);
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
          const interactive = Boolean(onSelect);
          return (
            <g
              key={node.id}
              className={interactive ? "node-hit" : undefined}
              tabIndex={interactive ? 0 : undefined}
              role={interactive ? "button" : undefined}
              aria-label={interactive ? `گره ${node.key}` : undefined}
              onClick={interactive ? () => onSelect(node) : undefined}
              onKeyDown={
                interactive
                  ? (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        onSelect(node);
                      }
                    }
                  : undefined
              }
            >
              <circle className="node-ring" cx={point.x} cy={point.y} r={r} fill={fill} stroke={stroke} strokeWidth="2.5" />
              <text
                x={point.x}
                y={point.y + 5}
                textAnchor="middle"
                fontSize="15"
                fontFamily="Sahel, Tahoma, sans-serif"
                fill="#1b2430"
              >
                {String(node.key)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function formatInorder(root) {
  const keys = inorder(root);
  if (keys.length === 0) return "—";
  return keys.join(" ، ");
}
