"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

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
  const pathname = usePathname();

  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex items-center gap-1 text-meta text-gray-600">
        {Crumbs.map((crumb, index) => {
          const isLast = index === Crumbs.length - 1;
          const isCurrent = crumb.href === pathname;

          return (
            <li key={crumb.href} className="flex items-center">
              {index > 0 && (
                <ChevronRight
                  aria-hidden="true"
                  className="mx-2 h-3 w-3 text-gray-400 flex-shrink-0"
                />
              )}
              <Link
                href={crumb.href}
                aria-current={isCurrent ? "page" : undefined}
                className={clsx(
                  "transition-colors duration-200",
                  "focus:outline-none",
                  isCurrent && ["text-primary-700 font-semibold"],
                  !isCurrent && ["text-gray-600 hover:text-gray-900"]
                )}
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
