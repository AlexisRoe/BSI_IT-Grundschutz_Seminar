import { useState } from "react";
import { COURSE_OVERVIEW_LABEL, NAV_SECTIONS } from "@/app/navigation.constants";
import { lessonLabel, topicLabel } from "@/app/navigation.utils";
import { type Route, toHash } from "@/app/routes.constants";
import { findLesson, lessonsOf } from "@/content/content.utils";
import { TOPICS } from "@/content/topics.constants";
import { useCourse } from "@/hooks/course.hook";
import { Navigation, type NavigationItemProps } from "@/ui";

type OpenState = Record<string, boolean>;

const COURSE_KEY = "course";
const topicKey = (id: number) => `topic-${id}`;

/** Branches to expand for a route: the course and the current lesson's topic. */
function openFor(route: Route, lessonTopic: number | undefined): OpenState {
  if (route.name === "course") return { [COURSE_KEY]: true };
  if (route.name !== "lesson") return {};
  return lessonTopic === undefined
    ? { [COURSE_KEY]: true }
    : { [COURSE_KEY]: true, [topicKey(lessonTopic)]: true };
}

/** Props of {@link CourseNavItem}; the remaining props are forwarded to `Navigation.Item`. */
export interface CourseNavItemProps extends Omit<NavigationItemProps, "label" | "children"> {
  route: Route;
}

/**
 * The "Kurs" entry of the sidebar as a tree: overview, topics (`1.`) and
 * lessons (`1.1`). Inside a lesson its topic is expanded and the lesson is
 * marked as current; elsewhere the tree starts collapsed.
 */
export function CourseNavItem({ route, ...rest }: CourseNavItemProps) {
  const course = useCourse();
  const lessonId = route.name === "lesson" ? route.lessonId : undefined;
  const lessonTopic = course && lessonId ? findLesson(course, lessonId)?.topic.topic : undefined;
  const syncKey = `${toHash(route)}|${lessonTopic ?? ""}`;
  const [synced, setSynced] = useState(syncKey);
  const [open, setOpen] = useState<OpenState>(() => openFor(route, lessonTopic));

  if (syncKey !== synced) {
    setSynced(syncKey);
    setOpen(openFor(route, lessonTopic));
  }

  const branch = (key: string) => ({
    open: open[key] ?? false,
    onOpenChange: (next: boolean) => setOpen((s) => ({ ...s, [key]: next })),
  });

  return (
    <Navigation.Item
      {...rest}
      icon={NAV_SECTIONS.course.icon}
      label={NAV_SECTIONS.course.label}
      {...branch(COURSE_KEY)}
    >
      <Navigation.Item
        target={toHash({ name: "course" })}
        label={COURSE_OVERVIEW_LABEL}
        current={route.name === "course"}
      />
      {TOPICS.map((topic) => {
        const lessons = course ? lessonsOf(course, topic.id) : [];
        const label = topicLabel(topic.id, topic.title);
        if (lessons.length === 0) {
          return (
            <Navigation.Item key={topic.id} target={toHash({ name: "course" })} label={label} />
          );
        }
        return (
          <Navigation.Item key={topic.id} label={label} {...branch(topicKey(topic.id))}>
            {lessons.map((lesson, i) => (
              <Navigation.Item
                key={lesson.id}
                target={toHash({ name: "lesson", lessonId: lesson.id })}
                label={lessonLabel(topic.id, i, lesson.title)}
                current={lesson.id === lessonId}
              />
            ))}
          </Navigation.Item>
        );
      })}
    </Navigation.Item>
  );
}
