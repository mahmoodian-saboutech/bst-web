import { lazy, Suspense, useLayoutEffect, useReducer } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { PageLoadingSkeleton } from "./components/PageLoadingSkeleton.jsx";
import { GlassToaster } from "./components/liquid-glass/glass-toast.jsx";
import { isRouteReady, normalizePath, prefetchRoute, routeModules } from "./lib/route-modules.js";

const Home = lazy(routeModules["/"]);
const Quiz = lazy(routeModules["/quiz"]);
const Why = lazy(routeModules["/lesson/why"]);
const Definition = lazy(routeModules["/lesson/definition"]);
const Subtree = lazy(routeModules["/lesson/subtree"]);
const Skew = lazy(routeModules["/lesson/skew"]);
const Unique = lazy(routeModules["/lesson/unique"]);
const Inorder = lazy(routeModules["/lesson/inorder"]);
const Search = lazy(routeModules["/lesson/search"]);
const Missing = lazy(routeModules["/lesson/missing"]);
const MinMax = lazy(routeModules["/lesson/minmax"]);
const Insert = lazy(routeModules["/lesson/insert"]);
const Repeat = lazy(routeModules["/lesson/repeat"]);
const Delete = lazy(routeModules["/lesson/delete"]);
const DeleteOne = lazy(routeModules["/lesson/delete-one"]);
const DeleteTwo = lazy(routeModules["/lesson/delete-two"]);
const Height = lazy(routeModules["/lesson/height"]);
const Cost = lazy(routeModules["/lesson/cost"]);
const Average = lazy(routeModules["/lesson/average"]);
const Proof = lazy(routeModules["/lesson/proof"]);
const Practice = lazy(routeModules["/lesson/practice"]);
const Playground = lazy(routeModules["/lesson/playground"]);
const Uses = lazy(routeModules["/lesson/uses"]);

function useRouteChunkGate(pathname) {
  const path = normalizePath(pathname);
  const [, bump] = useReducer((value) => value + 1, 0);
  const ready = isRouteReady(path);

  useLayoutEffect(() => {
    if (ready) return undefined;
    let cancelled = false;
    prefetchRoute(path).finally(() => {
      if (!cancelled) bump();
    });
    return () => {
      cancelled = true;
    };
  }, [path, ready]);

  return ready;
}

function AppRoutes() {
  const location = useLocation();
  const path = normalizePath(location.pathname);
  const ready = useRouteChunkGate(path);
  const variant = path === "/" ? "home" : "lesson";
  const fallback = <PageLoadingSkeleton variant={variant} />;

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  // Show skeleton while the route chunk is cold. This also covers in-app
  // navigations where React transitions would otherwise keep the previous page.
  if (!ready) return fallback;

  return (
    <Suspense fallback={fallback}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/lesson/why" element={<Why />} />
        <Route path="/lesson/definition" element={<Definition />} />
        <Route path="/lesson/subtree" element={<Subtree />} />
        <Route path="/lesson/skew" element={<Skew />} />
        <Route path="/lesson/unique" element={<Unique />} />
        <Route path="/lesson/inorder" element={<Inorder />} />
        <Route path="/lesson/search" element={<Search />} />
        <Route path="/lesson/missing" element={<Missing />} />
        <Route path="/lesson/minmax" element={<MinMax />} />
        <Route path="/lesson/insert" element={<Insert />} />
        <Route path="/lesson/repeat" element={<Repeat />} />
        <Route path="/lesson/delete" element={<Delete />} />
        <Route path="/lesson/delete-one" element={<DeleteOne />} />
        <Route path="/lesson/delete-two" element={<DeleteTwo />} />
        <Route path="/lesson/height" element={<Height />} />
        <Route path="/lesson/cost" element={<Cost />} />
        <Route path="/lesson/average" element={<Average />} />
        <Route path="/lesson/proof" element={<Proof />} />
        <Route path="/lesson/practice" element={<Practice />} />
        <Route path="/lesson/playground" element={<Playground />} />
        <Route path="/lesson/uses" element={<Uses />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <>
      <AppRoutes />
      <GlassToaster
        side="bottom"
        align="start"
        title="پیام‌ها"
        labels={{ less: "کمتر", clear: "پاک کردن" }}
      />
    </>
  );
}
