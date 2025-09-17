import Link from "next/link";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-background">
      <div className="mx-auto max-w-8xl h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="text-section font-bold flex gap-1 group-hover:opacity-80 transition-opacity duration-200">
            <span className="text-gray-900">Applica</span>
            <span className="text-primary-600">APP</span>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
