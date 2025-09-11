"use client";
import Link from "next/link";
import { useEffect } from "react";
import { Moon } from "lucide-react";
import { Button } from "@/stories/components/Button/Button";
import StepCard from "@/frontend/components/landing/StepCard";
import Image from "next/image";
import ThemeToggle from "@/frontend/components/themeToggle/themeToggle";

export default function HomePage() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal-on-scroll")
    );
    if (elements.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-dvh overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-20 backdrop-blur border-b border-card-border">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="font-semibold text-lg flex gap-1">
              <span>Applica</span>
              <span className="text-primary-600">APP</span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Aurora background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="aurora-blob w-[36rem] h-[36rem] left-[-8rem] top-[-6rem] bg-[radial-gradient(closest-side,_var(--color-primary-400),_transparent_70%)]" />
        <div className="aurora-blob w-[28rem] h-[28rem] right-[-6rem] top-[6rem] [animation-delay:-2s] bg-[radial-gradient(closest-side,_var(--color-primary-300),_transparent_70%)]" />
        <div className="aurora-blob w-[34rem] h-[34rem] left-[20%] bottom-[-10rem] [animation-delay:-4s] bg-[radial-gradient(closest-side,_var(--color-primary-500),_transparent_70%)]" />
      </div>

      {/* Hero */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28 text-center">
          <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight reveal-on-scroll animate-fade-in-up duration-700 ease-in-out">
            All-in-one assistant for your job search
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-body text-gray-700 dark:text-gray-300 reveal-on-scroll animate-fade-in-up duration-700 ease-in-out">
            Build a standout profile, generate tailored resumes, and apply in
            one click. Designed with best-in-class UX to keep you focused.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 reveal-on-scroll animate-fade-in-up duration-700 ease-in-out">
            <Button icon={true}>
              <Link href="/profile">Build your profile</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="relative">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-8">
            How it works
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <StepCard
              step={1}
              title="Import"
              description="Connect LinkedIn to import your experience in seconds."
            />
            <StepCard
              step={2}
              title="Refine"
              description="Tweak your profile and let AI enhance clarity and impact."
            />
            <StepCard
              step={3}
              title="Apply"
              description="Generate tailored resumes and apply faster with tracking built-in."
            />
          </ol>
        </div>
      </section>
    </div>
  );
}
