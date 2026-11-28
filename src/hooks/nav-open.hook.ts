import { useState } from "react";
import { type Route, toHash } from "@/app/routes.constants";
import { NAV_OVERLAY_MEDIA_QUERY } from "@/config/app.config";
import { useSettingsStore } from "@/stores/settings.store";

function isOverlayViewport(): boolean {
  return typeof window !== "undefined" && !!window.matchMedia?.(NAV_OVERLAY_MEDIA_QUERY).matches;
}

/**
 * Open state of the sidebar, driven by the settings: on start it follows
 * `navOpenOnStart` (or `navOpenOnLesson` when the app opens on a lesson),
 * and every newly opened lesson applies `navOpenOnLesson`. On small screens,
 * where the sidebar covers the page, it closes on every navigation.
 */
export function useNavOpen(route: Route): [boolean, (open: boolean) => void] {
  const { navOpenOnStart, navOpenOnLesson } = useSettingsStore();
  const [open, setOpen] = useState(() =>
    route.name === "lesson" ? navOpenOnLesson : navOpenOnStart,
  );
  const location = toHash(route);
  const [seen, setSeen] = useState(location);

  if (location !== seen) {
    setSeen(location);
    if (isOverlayViewport()) setOpen(false);
    else if (route.name === "lesson") setOpen(navOpenOnLesson);
  }
  return [open, setOpen];
}
