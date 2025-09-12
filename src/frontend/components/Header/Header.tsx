import Link from "next/link";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

export default function Header() {
  return (
    <header className="border-b border-card-border">
      <div className="mx-auto max-w-[90rem] h-16 flex items-center justify-between  pr-2 pl-2 sm:pr-8 sm:pl-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="font-semibold text-lg flex gap-1">
            <span>Applica</span>
            <span className="text-primary-600">APP</span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
