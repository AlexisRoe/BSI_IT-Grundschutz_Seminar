import { loadCourse } from "@/content/content.utils";
import { getTopic } from "@/content/topics.constants";
import { routeCrumbs, sectionOf } from "./navigation.utils";
import type { Route } from "./routes.constants";

const labels = (route: Route, course?: Awaited<ReturnType<typeof loadCourse>>) =>
  routeCrumbs(route, course).map((c) => c.label);

describe("sectionOf", () => {
  it.each<[Route, string | undefined]>([
    [{ name: "dashboard" }, "dashboard"],
    [{ name: "lesson", lessonId: "x" }, "course"],
    [{ name: "lab", labId: "x" }, "labs"],
    [{ name: "exam-run" }, "exam"],
    [{ name: "exam-result", examId: "x" }, "exam"],
    [{ name: "glossary" }, "glossary"],
    [{ name: "not-found" }, undefined],
  ])("maps %o to %s", (route, section) => {
    expect(sectionOf(route)).toBe(section);
  });
});

describe("routeCrumbs", () => {
  it("shows only Start on the dashboard and unknown pages", () => {
    expect(labels({ name: "dashboard" })).toEqual(["Start"]);
    expect(labels({ name: "not-found" })).toEqual(["Start"]);
  });

  it.each<[Route, string[]]>([
    [{ name: "course" }, ["Start", "Kurs"]],
    [{ name: "labs" }, ["Start", "Labore"]],
    [{ name: "training" }, ["Start", "Training"]],
    [{ name: "review" }, ["Start", "Karteikarten"]],
    [{ name: "exam" }, ["Start", "Prüfungssimulation"]],
    [{ name: "exam-run" }, ["Start", "Prüfungssimulation", "Laufende Prüfung"]],
    [{ name: "exam-result", examId: "e1" }, ["Start", "Prüfungssimulation", "Ergebnis"]],
    [{ name: "progress" }, ["Start", "Fortschritt"]],
    [{ name: "glossary" }, ["Start", "Glossar"]],
    [{ name: "settings" }, ["Start", "Einstellungen"]],
  ])("builds the trail for %o", (route, expected) => {
    expect(labels(route)).toEqual(expected);
  });

  it("adds the numbered lesson, without its topic, once the course is loaded", async () => {
    const course = await loadCourse();
    const topic = course.topics.find((t) => t.lessons.length > 1);
    const lesson = topic?.lessons[1];
    if (!topic || !lesson) throw new Error("course without lessons");
    const meta = getTopic(topic.topic);
    const route: Route = { name: "lesson", lessonId: lesson.id };

    expect(labels(route)).toEqual(["Start", "Kurs"]);
    const crumbs = routeCrumbs(route, course);
    expect(crumbs.map((c) => c.label)).toEqual(["Start", "Kurs", `${meta.id}.2 ${lesson.title}`]);
    expect(crumbs[1]?.route).toEqual({ name: "course" });
    expect(crumbs[2]?.route).toEqual(route);
  });

  it("adds the lab title for a lab", async () => {
    const course = await loadCourse();
    const lab = course.labs[0];
    if (!lab) throw new Error("course without labs");
    expect(labels({ name: "lab", labId: lab.id }, course)).toEqual(["Start", "Labore", lab.title]);
    expect(labels({ name: "lab", labId: "missing" }, course)).toEqual(["Start", "Labore"]);
  });
});
