/** Every screen of the app; parsed from and serialised to the URL hash. */
export type Route =
  | { name: "dashboard" }
  | { name: "course" }
  | { name: "lesson"; lessonId: string }
  | { name: "labs" }
  | { name: "lab"; labId: string }
  | { name: "training" }
  | { name: "review" }
  | { name: "exam" }
  | { name: "exam-run" }
  | { name: "exam-result"; examId: string }
  | { name: "progress" }
  | { name: "glossary" }
  | { name: "settings" }
  | { name: "not-found" };

type StaticRouteName = Exclude<Route["name"], "lesson" | "lab" | "exam-result" | "not-found">;

/** Path of every route without parameters; the single source for parsing and building hashes. */
const STATIC_PATHS: Readonly<Record<StaticRouteName, string>> = {
  dashboard: "",
  course: "kurs",
  labs: "labor",
  training: "training",
  review: "wiederholen",
  exam: "pruefung",
  "exam-run": "pruefung/laufend",
  progress: "fortschritt",
  glossary: "glossar",
  settings: "einstellungen",
};

const BY_PATH = new Map<string, Route>(
  Object.entries(STATIC_PATHS).map(([name, path]) => [path, { name } as Route]),
);

/** Parses a location hash such as `#/kurs/t06-l01` into a route. */
export function parseHash(hash: string): Route {
  const path = hash.replace(/^#\/?/, "").replace(/\/$/, "");
  const fixed = BY_PATH.get(path);
  if (fixed) return fixed;
  const [first, second, third] = path.split("/").map(decodeURIComponent);
  if (first === "kurs" && second && !third) return { name: "lesson", lessonId: second };
  if (first === "labor" && second && !third) return { name: "lab", labId: second };
  if (first === "pruefung" && second === "ergebnis" && third) {
    return { name: "exam-result", examId: third };
  }
  return { name: "not-found" };
}

/** Builds the hash for a route, e.g. `#/kurs/t06-l01`. */
export function toHash(route: Route): string {
  switch (route.name) {
    case "lesson":
      return `#/kurs/${encodeURIComponent(route.lessonId)}`;
    case "lab":
      return `#/labor/${encodeURIComponent(route.labId)}`;
    case "exam-result":
      return `#/pruefung/ergebnis/${encodeURIComponent(route.examId)}`;
    case "not-found":
      return "#/";
    default:
      return `#/${STATIC_PATHS[route.name]}`;
  }
}
