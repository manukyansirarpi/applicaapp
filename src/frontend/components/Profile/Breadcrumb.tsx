"use client";
import Link from "next/link";

type Crumb = {
  label: string;
  href: string;
};

const Crumbs: Crumb[] = [
  { label: "Profile", href: "/profile" },
  { label: "Short Bio", href: "/profile/bio" },
  { label: "Experience", href: "/profile/experience" },
  { label: "Education", href: "/profile/education" },
  { label: "Skills", href: "/profile/skills" },
];
export default function ProfileBreadcrumb() {
  return (
    <nav aria-label="Breadcrumb navigation">
      <ol className="flex items-center gap-3">
        {Crumbs.map((crumb) => {
          return (
            <li key={crumb.href} className="flex items-center h-8">
              <Link
                href={crumb.href}
                className="text-base font-medium text-gray-600  hover:text-primary-600 focus:outline-none focus:text-primary-600 transition-colors duration-200"
              >
                {crumb.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
