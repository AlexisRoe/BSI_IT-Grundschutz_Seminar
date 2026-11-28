import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/** User preferences; stored separately from the learning progress. */
export interface SettingsData {
  /** Show the sidebar when the app starts. */
  navOpenOnStart: boolean;
  /** Show the sidebar whenever a lesson is opened. */
  navOpenOnLesson: boolean;
}

interface SettingsActions {
  setNavOpenOnStart: (value: boolean) => void;
  setNavOpenOnLesson: (value: boolean) => void;
}

/** Settings plus their actions. */
export type SettingsState = SettingsData & SettingsActions;

/** localStorage key of the settings store. */
export const SETTINGS_STORAGE_KEY = "gs-praktiker-settings";

/** Default settings for a new installation. */
export const DEFAULT_SETTINGS: Readonly<SettingsData> = {
  navOpenOnStart: true,
  navOpenOnLesson: false,
};

/** User settings, persisted locally; not part of progress export, import or reset. */
export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      setNavOpenOnStart: (navOpenOnStart) => set({ navOpenOnStart }),
      setNavOpenOnLesson: (navOpenOnLesson) => set({ navOpenOnLesson }),
    }),
    {
      name: SETTINGS_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ navOpenOnStart, navOpenOnLesson }) => ({ navOpenOnStart, navOpenOnLesson }),
    },
  ),
);
