import { routeCrumbs } from "@/app/navigation.utils";
import { parseHash, type Route, toHash } from "@/app/routes.constants";
import { useCourse } from "@/hooks/course.hook";
import { navigate } from "@/hooks/hash-route.hook";
import { BreadCrumbs } from "@/ui";

/** Breadcrumb trail of the current route, shown under the title in the sticky page header. */
export function HeaderBreadcrumbs({ route }: { route: Route }) {
  const course = useCourse();
  return (
    <BreadCrumbs
      className="app__crumbs"
      aria-label="Brotkrümelnavigation"
      onNavigate={(target) => navigate(parseHash(target))}
    >
      {routeCrumbs(route, course).map((crumb) => (
        <BreadCrumbs.Item key={crumb.label} target={toHash(crumb.route)}>
          {crumb.label}
        </BreadCrumbs.Item>
      ))}
    </BreadCrumbs>
  );
}
