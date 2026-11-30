import "@testing-library/jest-dom/vitest";
import { useExamStore } from "./src/stores/exam.store";
import { useProgressStore } from "./src/stores/progress.store";
import { DEFAULT_SETTINGS, useSettingsStore } from "./src/stores/settings.store";
import { stubMatchMedia } from "./src/ui/testing";

stubMatchMedia();

// Every test starts with empty progress, no running exam and default settings.
beforeEach(() => {
  localStorage.clear();
  useProgressStore.getState().reset();
  useExamStore.getState().clear();
  useSettingsStore.setState({ ...DEFAULT_SETTINGS });
});
