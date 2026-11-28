import { type Course, findLesson } from "@/content/content.utils";
import { NAV_SECTIONS, type SectionName } from "./navigation.constants";
import type { Route } from "./routes.constants";

/** One step of the breadcrumb trail. */
export interface Crumb {
  label: string;
  route: Route;
}

/** The top-level section a route belongs to, or `undefined` for unknown pages. */
export function sectionOf(route: Route): SectionName | undefined {
  switch (route.name) {
    case "lesson":
      return "course";
    case "lab":
      return "labs";
    case "exam-run":
    case "exam-result":
      return "exam";
    case "not-found":
      return undefined;
    default:
      return route.name;
  }
}

/** Number and title of a lesson as shown in the course, e.g. `6.1 Netzplan erstellen`. */
export function lessonLabel(topicId: number, index: number, title: string): string {
  return `${topicId}.${index + 1} ${title}`;
}

/** Number and title of a topic, e.g. `6. Umsetzung der IT-Grundschutz-Vorgehensweise`. */
export function topicLabel(topicId: number, title: string): string {
  return `${topicId}. ${title}`;
}

/**
 * Breadcrumb trail for a route, always starting at Start, e.g.
 * Start / Kurs / 2.3 Lesson. The lesson's topic is left out; its number
 * prefixes the lesson. Lesson and lab titles are added once the course has loaded.
 */
export function routeCrumbs(route: Route, course: Course | undefined): Crumb[] {
  const crumbs: Crumb[] = [toCrumb("dashboard")];
  const section = sectionOf(route);
  if (!section || section === "dashboard") return crumbs;
  crumbs.push(toCrumb(section));

  if (route.name === "lesson" && course) {
    const found = findLesson(course, route.lessonId);
    if (found) {
      crumbs.push({
        label: lessonLabel(found.topic.topic, found.index, found.lesson.title),
        route,
      });
    }
  } else if (route.name === "lab" && course) {
    const lab = course.labs.find((l) => l.id === route.labId);
    if (lab) crumbs.push({ label: lab.title, route });
  } else if (route.name === "exam-run") {
    crumbs.push({ label: "Laufende Prüfung", route });
  } else if (route.name === "exam-result") {
    crumbs.push({ label: "Ergebnis", route });
  }
  return crumbs;
}

function toCrumb(section: SectionName): Crumb {
  const { label, route } = NAV_SECTIONS[section];
  return { label, route };
}
