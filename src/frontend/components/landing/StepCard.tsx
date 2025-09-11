export default function StepCard({
  step,
  title,
  description,
}: {
  step: number;
  title: string;
  description: string;
}) {
  return (
    <li className="reveal-on-scroll rounded-xl border border-card-border bg-card-background p-5 shadow-elevate">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-primary-100 text-primary-700 text-sm font-semibold">
          {step}
        </div>
        <div>
          <h4 className="text-lg font-semibold">{title}</h4>
          <p className="mt-1 text-normal text-gray-700">{description}</p>
        </div>
      </div>
    </li>
  );
}
