import { act, renderHook } from "@testing-library/react";
import type { Route } from "@/app/routes.constants";
import { DEFAULT_SETTINGS, useSettingsStore } from "@/stores/settings.store";
import { useNavOpen } from "./nav-open.hook";

const lesson = (lessonId: string): Route => ({ name: "lesson", lessonId });

function setViewport(overlay: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: overlay,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia;
}

function renderNavOpen(initial: Route) {
  return renderHook(({ route }) => useNavOpen(route), { initialProps: { route: initial } });
}

describe("useNavOpen", () => {
  const originalMatchMedia = window.matchMedia;
  beforeEach(() => {
    useSettingsStore.setState({ ...DEFAULT_SETTINGS });
    setViewport(false);
  });
  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  it("starts open by default and closed when disabled", () => {
    expect(renderNavOpen({ name: "dashboard" }).result.current[0]).toBe(true);
    useSettingsStore.getState().setNavOpenOnStart(false);
    expect(renderNavOpen({ name: "dashboard" }).result.current[0]).toBe(false);
  });

  it("uses the lesson setting when the app opens on a lesson", () => {
    expect(renderNavOpen(lesson("a")).result.current[0]).toBe(false);
  });

  it("applies the lesson setting whenever a new lesson is opened", () => {
    const { result, rerender } = renderNavOpen({ name: "dashboard" });
    expect(result.current[0]).toBe(true);

    rerender({ route: lesson("a") });
    expect(result.current[0]).toBe(false);

    act(() => result.current[1](true));
    rerender({ route: lesson("a") });
    expect(result.current[0]).toBe(true);

    useSettingsStore.getState().setNavOpenOnLesson(true);
    act(() => result.current[1](false));
    rerender({ route: lesson("b") });
    expect(result.current[0]).toBe(true);
  });

  it("keeps the state when moving between other pages", () => {
    const { result, rerender } = renderNavOpen({ name: "dashboard" });
    act(() => result.current[1](false));
    rerender({ route: { name: "glossary" } });
    expect(result.current[0]).toBe(false);
  });

  it("closes on every navigation when the sidebar is an overlay", () => {
    setViewport(true);
    useSettingsStore.getState().setNavOpenOnLesson(true);
    const { result, rerender } = renderNavOpen({ name: "dashboard" });
    act(() => result.current[1](true));
    rerender({ route: lesson("a") });
    expect(result.current[0]).toBe(false);
  });
});
