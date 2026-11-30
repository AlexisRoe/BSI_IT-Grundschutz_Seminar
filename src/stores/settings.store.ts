import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { REVIEW_NEW_PER_DAY } from "@/config/review.config";

/** User preferences; stored separately from the learning progress. */
export interface SettingsData {
  /** Show the sidebar when the app starts. */
  navOpenOnStart: boolean;
  /** Show the sidebar whenever a lesson is opened. */
  navOpenOnLesson: boolean;
  /** Flashcards seen for the first time per day. */
  newCardsPerDay: number;
}

interface SettingsActions {
  setNavOpenOnStart: (value: boolean) => void;
  setNavOpenOnLesson: (value: boolean) => void;
  setNewCardsPerDay: (value: number) => void;
}

/** Settings plus their actions. */
export type SettingsState = SettingsData & SettingsActions;

/** localStorage key of the settings store. */
export const SETTINGS_STORAGE_KEY = "gs-praktiker-settings";

/** Default settings for a new installation. */
export const DEFAULT_SETTINGS: Readonly<SettingsData> = {
  navOpenOnStart: true,
  navOpenOnLesson: false,
  newCardsPerDay: REVIEW_NEW_PER_DAY,
};

/** User settings, persisted locally; not part of progress export, import or reset. */
export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      setNavOpenOnStart: (navOpenOnStart) => set({ navOpenOnStart }),
      setNavOpenOnLesson: (navOpenOnLesson) => set({ navOpenOnLesson }),
      setNewCardsPerDay: (newCardsPerDay) => set({ newCardsPerDay }),
    }),
    {
      name: SETTINGS_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ navOpenOnStart, navOpenOnLesson, newCardsPerDay }) => ({
        navOpenOnStart,
        navOpenOnLesson,
        newCardsPerDay,
      }),
    },
  ),
);
