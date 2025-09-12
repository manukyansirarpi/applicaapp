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
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center xs:gap-2 text-sm text-gray-600">
        {Crumbs.map((crumb, index) => {
          const isFirst = index === 0;
          return (
            <li key={crumb.href} className="flex items-center">
              {index > 0 && (
                <ChevronRight
                  aria-hidden="true"
                  className="xs:mx-2 h-4 w-4 text-gray-300"
                />
              )}
              <Link
                href={crumb.href}
                aria-current={isFirst ? "page" : undefined}
                className={clsx(
                  crumb.href == pathname && "font-semibold text-primary-500",
                  crumb.href !== pathname &&
                    "text-gray-600 hover:text-gray-900 transition-colors"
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
