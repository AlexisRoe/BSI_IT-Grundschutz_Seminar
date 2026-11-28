import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { loadCourse } from "@/content/content.utils";
import { getTopic } from "@/content/topics.constants";
import { DEFAULT_SETTINGS, useSettingsStore } from "@/stores/settings.store";
import { App } from "./app.component";

function goTo(hash: string) {
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  });
}

const sidebar = () => within(screen.getByLabelText("Hauptnavigation"));
const header = () => within(screen.getByLabelText("Brotkrümelnavigation"));

async function secondLesson() {
  const course = await loadCourse();
  const topic = course.topics.find((t) => t.lessons.length > 1);
  const lesson = topic?.lessons[1];
  if (!topic || !lesson) throw new Error("course without lessons");
  return { topic: getTopic(topic.topic), lesson, first: topic.lessons[0] };
}

describe("sidebar course tree and header breadcrumbs", () => {
  beforeEach(() => useSettingsStore.setState({ ...DEFAULT_SETTINGS }));
  afterEach(() => goTo("#/"));

  it("keeps the course tree collapsed outside the course and marks the section", async () => {
    goTo("#/glossar");
    render(<App />);
    const kurs = sidebar().getByRole("menuitem", { name: "Kurs" });
    expect(kurs).toHaveAttribute("aria-expanded", "false");
    expect(sidebar().getByRole("menuitem", { name: "Glossar" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(header().getByText("Glossar")).toBeInTheDocument();

    fireEvent.click(kurs);
    expect(kurs).toHaveAttribute("aria-expanded", "true");
    expect(sidebar().getByRole("menuitem", { name: "Übersicht" })).toBeInTheDocument();
  });

  it("expands the lesson's topic, highlights the lesson and shows the trail in the header", async () => {
    const { topic, lesson, first } = await secondLesson();
    useSettingsStore.setState({ navOpenOnLesson: true });
    goTo(`#/kurs/${lesson.id}`);
    render(<App />);

    const lessonLabel = `${topic.id}.2 ${lesson.title}`;
    const current = await sidebar().findByRole("menuitem", { name: lessonLabel });
    expect(current).toHaveAttribute("aria-current", "page");
    expect(
      sidebar().getByRole("menuitem", { name: `${topic.id}. ${topic.title}` }),
    ).toHaveAttribute("aria-expanded", "true");

    expect(await header().findByText(lessonLabel)).toBeInTheDocument();
    expect(header().queryByText(`${topic.id}. ${topic.title}`)).toBeNull();

    if (!first) throw new Error("missing first lesson");
    fireEvent.click(sidebar().getByRole("menuitem", { name: `${topic.id}.1 ${first.title}` }));
    expect(window.location.hash).toBe(`#/kurs/${first.id}`);
  });

  it("follows the sidebar settings", async () => {
    const { lesson } = await secondLesson();
    useSettingsStore.setState({ navOpenOnStart: false, navOpenOnLesson: true });
    const { container } = render(<App />);
    const page = container.querySelector(".eink-page");
    expect(page).toHaveClass("eink-page--nav-closed");

    goTo(`#/kurs/${lesson.id}`);
    expect(page).toHaveClass("eink-page--nav-open");
  });
});
