import type { IconName } from "@/ui";
import type { Route } from "./routes.constants";

/** A top-level area of the app, shown in the sidebar and as the first breadcrumb after Start. */
export interface NavSection {
  route: Route;
  icon: IconName;
  label: string;
}

/** Route names that are top-level sections. */
export type SectionName =
  | "dashboard"
  | "course"
  | "labs"
  | "training"
  | "review"
  | "exam"
  | "progress"
  | "glossary"
  | "settings";

/** Sidebar sections in display order. The course section is rendered as a lesson tree. */
export const NAV_SECTIONS: Readonly<Record<SectionName, NavSection>> = {
  dashboard: { route: { name: "dashboard" }, icon: "home", label: "Start" },
  course: { route: { name: "course" }, icon: "list", label: "Kurs" },
  labs: { route: { name: "labs" }, icon: "layout-grid", label: "Labore" },
  training: { route: { name: "training" }, icon: "refresh", label: "Training" },
  review: { route: { name: "review" }, icon: "calendar", label: "Karteikarten" },
  exam: { route: { name: "exam" }, icon: "clock", label: "Prüfungssimulation" },
  progress: { route: { name: "progress" }, icon: "circle-check", label: "Fortschritt" },
  glossary: { route: { name: "glossary" }, icon: "search", label: "Glossar" },
  settings: { route: { name: "settings" }, icon: "settings", label: "Einstellungen" },
};

/** Label of the course overview entry inside the course tree. */
export const COURSE_OVERVIEW_LABEL = "Übersicht";
