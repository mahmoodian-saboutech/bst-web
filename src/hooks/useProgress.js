import { useSyncExternalStore } from "react";
import {
  learnedRatio,
  loadProgress,
  quizReport,
  resetProgress,
  stageClear,
} from "../lib/progress.js";
import { STAGES } from "../lib/catalog.js";

function subscribe(onStoreChange) {
  window.addEventListener("bst-progress", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("bst-progress", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getSnapshot() {
  return localStorage.getItem("aut-bst-lesson-v1") || "";
}

export function useProgressTick() {
  return useSyncExternalStore(subscribe, getSnapshot, () => "");
}

export function useLearnedRatio() {
  useProgressTick();
  return learnedRatio();
}

export function useStageClear(stage) {
  useProgressTick();
  return stage ? stageClear(stage) : false;
}

export function useResumeStage() {
  useProgressTick();
  return (
    STAGES.find((stage) => stage.topic && !stageClear(stage)) ||
    STAGES.find((stage) => stage.id === "quiz")
  );
}

export function useQuizReport() {
  useProgressTick();
  return quizReport();
}

export function useRawProgress() {
  useProgressTick();
  return loadProgress();
}

export { resetProgress };
