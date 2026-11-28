# 0021. Sidebar course tree, header breadcrumbs and sidebar settings

Date: 2026-11-28 · Status: accepted

## Context
The sidebar had a single "Kurs" entry, so reaching a lesson always went through the course overview. Breadcrumbs sat at the top of the lesson page and scrolled away. Some learners want the sidebar open when the app starts, but not covering the text while they read a lesson. e-ink-ui-lib 1.6.1's `Navigation` could not render a persistent tree: a submenu always started closed, closed on any outside click or blur, and had no "current" state.

## Decision
- **Extend the library, not the app.** e-ink-ui-lib 1.7.0 adds `open`/`defaultOpen`/`onOpenChange` and `current` (`aria-current="page"`, inverted and bold) to `Navigation.Item`. Vertical inline submenus stay open until toggled; only horizontal flyouts close on outside click. They are transparent, and `withSubmenuDividers={false}` on `Navigation` removes the lines between submenu items, which the app uses to keep the long lesson tree calm. The UI keeps coming from the library only (ADR 0003).
- **Course tree.** `CourseNavItem` (`src/components/course-nav.component.tsx`) renders Kurs → Übersicht, topics `1.`–`15.` and lessons `1.1` …, numbered like the course overview. Inside a lesson its topic is expanded and the lesson is current. On the overview only "Kurs" is expanded. Elsewhere the tree starts collapsed and can be opened by hand. The other top-level entries are marked current for their section (`sectionOf`, `src/app/navigation.utils.ts`).
- **Breadcrumbs in the sticky header**, on their own line under the app title. `routeCrumbs` builds the trail for every route: Start / section / lesson, lab or exam run/result. The lesson's topic is left out (Start / Kurs / 2.3 …), because the lesson number already names it and the long topic titles would crowd the header.
- **Controlled sidebar state.** `Page` is controlled by `useNavOpen` (`src/hooks/nav-open.hook.ts`). On start it follows "Seitenleiste beim Start öffnen" (default on), or the lesson setting when the app opens on a lesson. Each newly opened lesson applies "Seitenleiste beim Öffnen einer Lektion anzeigen" (default off). Below 767 px, where the sidebar is a full-screen overlay, it closes on every navigation.
- **Settings stored apart from progress.** `useSettingsStore` (`gs-praktiker-settings`) is not part of progress export, import or reset (ADR 0012), because these are device preferences, not learning data.

## Consequences
The app depends on e-ink-ui-lib ≥ 1.7.0. The mobile breakpoint is duplicated in `NAV_OVERLAY_MEDIA_QUERY` and must follow the library's `Page` breakpoint.
