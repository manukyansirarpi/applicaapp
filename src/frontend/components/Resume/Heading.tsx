type HeadingProps = {
  variant?: "section" | "entry" | "company" | "date";
  title: string;
};

export default function Heading({ title, variant = "section" }: HeadingProps) {
  return (
    <>
      {variant == "section" && (
        <h2 className="text-lg font-semibold text-primary-700 border-b border-gray-200 pb-4">
          {title}
        </h2>
      )}
      {variant == "entry" && (
        <h3 className="text-base font-semibold text-gray-800">{title}</h3>
      )}
      {variant == "company" && (
        <div className="text-primary-600 font-medium text-base">{title}</div>
      )}
      {variant == "date" && <p className="text-sm">{title}</p>}
    </>
  );
}
