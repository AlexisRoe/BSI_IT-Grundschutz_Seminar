import "./app.css";
import { CourseNavItem } from "@/components/course-nav.component";
import { HeaderBreadcrumbs } from "@/components/header-breadcrumbs.component";
import { UpdatePrompt } from "@/components/update-prompt.component";
import { NOTIFICATION_DURATION_MS } from "@/config/app.config";
import { CourseOverviewView } from "@/features/course/course-overview.view";
import { LessonView } from "@/features/course/lesson.view";
import { ExamResultView } from "@/features/exam/exam-result.view";
import { ExamRunView } from "@/features/exam/exam-run.view";
import { ExamStartView } from "@/features/exam/exam-start.view";
import { GlossaryView } from "@/features/glossary/glossary.view";
import { LabView } from "@/features/labs/lab.view";
import { LabsOverviewView } from "@/features/labs/labs-overview.view";
import { PracticeView } from "@/features/practice/practice.view";
import { DashboardView } from "@/features/progress/dashboard.view";
import { ProgressView } from "@/features/progress/progress.view";
import { SettingsView } from "@/features/progress/settings.view";
import { ReviewView } from "@/features/review/review.view";
import { navigate, useHashRoute } from "@/hooks/hash-route.hook";
import { useNavOpen } from "@/hooks/nav-open.hook";
import { EinkProvider, Flex, Navigation, Page, State, Title } from "@/ui";
import { NAV_SECTIONS, type SectionName } from "./navigation.constants";
import { sectionOf } from "./navigation.utils";
import { parseHash, type Route, toHash } from "./routes.constants";

function Screen({ route }: { route: Route }) {
  switch (route.name) {
    case "dashboard":
      return <DashboardView />;
    case "course":
      return <CourseOverviewView />;
    case "lesson":
      return <LessonView lessonId={route.lessonId} />;
    case "labs":
      return <LabsOverviewView />;
    case "lab":
      return <LabView labId={route.labId} />;
    case "training":
      return <PracticeView />;
    case "review":
      return <ReviewView />;
    case "exam":
      return <ExamStartView />;
    case "exam-run":
      return <ExamRunView />;
    case "exam-result":
      return <ExamResultView examId={route.examId} />;
    case "progress":
      return <ProgressView />;
    case "glossary":
      return <GlossaryView />;
    case "settings":
      return <SettingsView />;
    case "not-found":
      return (
        <State.Empty
          title="Seite nicht gefunden"
          action={{ label: "Zur Startseite", onClick: () => navigate({ name: "dashboard" }) }}
        />
      );
  }
}

const SECTION_NAMES = Object.keys(NAV_SECTIONS) as SectionName[];

function SectionItem({ name, active }: { name: SectionName; active: SectionName | undefined }) {
  const { route, icon, label } = NAV_SECTIONS[name];
  return (
    <Navigation.Item target={toHash(route)} icon={icon} label={label} current={name === active} />
  );
}

/** Root of the app: providers, navigation shell and the current screen. */
export function App() {
  const route = useHashRoute();
  const [navOpen, setNavOpen] = useNavOpen(route);
  const active = sectionOf(route);
  return (
    <EinkProvider notificationDuration={NOTIFICATION_DURATION_MS}>
      <Page className="app" navOpen={navOpen} onNavOpenChange={setNavOpen}>
        <Page.Header>
          <div className="app__header">
            <Page.NavToggle aria-label="Navigation ein- oder ausblenden" />
            <div className="app__heading">
              <Title size="3">IT-Grundschutz-Praktiker</Title>
              <HeaderBreadcrumbs route={route} />
            </div>
          </div>
        </Page.Header>
        <Page.Nav aria-label="Hauptnavigation">
          <Navigation
            withBorder={false}
            withSubmenuDividers={false}
            onSelect={(target) => navigate(parseHash(target))}
          >
            {SECTION_NAMES.map((name) =>
              name === "course" ? (
                <CourseNavItem key={name} route={route} />
              ) : (
                <SectionItem key={name} name={name} active={active} />
              ),
            )}
          </Navigation>
        </Page.Nav>
        <Page.Body>
          <div className="app__main">
            <Flex column gap="md">
              <UpdatePrompt />
              <Screen route={route} />
            </Flex>
          </div>
        </Page.Body>
      </Page>
    </EinkProvider>
  );
}
