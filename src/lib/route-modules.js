/** Shared dynamic imports for lazy routes and adjacent-page prefetch. */
export const routeModules = {
  "/": () => import("../pages/Home.jsx"),
  "/quiz": () => import("../pages/Quiz.jsx"),
  "/lesson/why": () => import("../pages/lessons/Why.jsx"),
  "/lesson/definition": () => import("../pages/lessons/Definition.jsx"),
  "/lesson/subtree": () => import("../pages/lessons/Subtree.jsx"),
  "/lesson/skew": () => import("../pages/lessons/Skew.jsx"),
  "/lesson/unique": () => import("../pages/lessons/Unique.jsx"),
  "/lesson/inorder": () => import("../pages/lessons/Inorder.jsx"),
  "/lesson/search": () => import("../pages/lessons/Search.jsx"),
  "/lesson/missing": () => import("../pages/lessons/Missing.jsx"),
  "/lesson/minmax": () => import("../pages/lessons/MinMax.jsx"),
  "/lesson/insert": () => import("../pages/lessons/Insert.jsx"),
  "/lesson/repeat": () => import("../pages/lessons/Repeat.jsx"),
  "/lesson/delete": () => import("../pages/lessons/Delete.jsx"),
  "/lesson/delete-one": () => import("../pages/lessons/DeleteOne.jsx"),
  "/lesson/delete-two": () => import("../pages/lessons/DeleteTwo.jsx"),
  "/lesson/height": () => import("../pages/lessons/Height.jsx"),
  "/lesson/cost": () => import("../pages/lessons/Cost.jsx"),
  "/lesson/average": () => import("../pages/lessons/Average.jsx"),
  "/lesson/proof": () => import("../pages/lessons/Proof.jsx"),
  "/lesson/practice": () => import("../pages/lessons/Practice.jsx"),
  "/lesson/playground": () => import("../pages/lessons/Playground.jsx"),
  "/lesson/uses": () => import("../pages/lessons/Uses.jsx"),
};

const pending = new Map();
const ready = new Set();

export function normalizePath(href) {
  if (!href) return "/";
  return href.replace(/\/$/, "") || "/";
}

export function isRouteReady(href) {
  return ready.has(normalizePath(href));
}

/** Prefetch (or reuse) a route chunk. Resolves when the module is ready. */
export function prefetchRoute(href) {
  const path = normalizePath(href);
  const load = routeModules[path];
  if (!load) {
    ready.add(path);
    return Promise.resolve(null);
  }
  if (ready.has(path)) return pending.get(path) || Promise.resolve(null);
  if (!pending.has(path)) {
    pending.set(
      path,
      load()
        .then((mod) => {
          ready.add(path);
          return mod;
        })
        .catch((error) => {
          pending.delete(path);
          throw error;
        }),
    );
  }
  return pending.get(path);
}
