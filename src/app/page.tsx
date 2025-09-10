import { Button } from "@/stories/components/Button/Button";
import { Sun } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <header className="sticky top-0 z-20 backdrop-blur border-b border-card-border">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            logo
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Sun />
            </div>
          </div>
        </div>
      </header>

     <section className="relative">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28 text-center">
          <h1
            className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight animate-wiggle delay-700 ease-linear"
          >
            All-in-one assistant for your job search
          </h1>
          <p
            className="mx-auto mt-4 max-w-2xl text-body text-gray-700 dark:text-gray-300 animate-wiggle delay-700 ease-linear"
          >
            Build a standout profile, generate tailored resumes, and apply in
            one click. Designed with best-in-class UX to keep you focused.
          </p>
          <div
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 reveal-on-scroll animate-wiggle delay-900 ease-linear"
          >
            <Button className="max-w-52 group" icon={true}>
              <Link
                href="/profile"
                className="w-full h-full flex items-center justify-center gap-1"
              >
                Build your profile
              </Link>
            </Button>
          </div>
        </div>
      </section>

     <section>
        <div className="mx-auto max-w-6xl px-4 py-16">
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


function StepCard({
  step,
  title,
  description,
}: {
  step: number;
  title: string;
  description: string;
}) {
  return (
    <li className="animate-wiggle delay-700 ease-linea rounded-xl border border-card-border bg-foreground p-5 ">
      <div className="flex items-start gap-3">
        <div className="flex px-2 rounded-full items-center justify-center bg-primary-100 text-primary-700 text-small font-semibold">
          {step}
        </div>
        <div>
          <h4 className="text-large font-semibold">{title}</h4>
          <p className="mt-1 text-body text-gray-700 dark:text-gray-300">
            {description}
          </p>
        </div>
      </div>
    </li>
  );
}