import Heading from "../Resume/Heading";

export default function EducationPreview() {
  return (
    <div className="space-y-4">
      <Heading title="Education" />
      <div className="space-y-2">
        <Heading
          variant="entry"
          title="Master of Science in Computer Science"
        />
        <Heading variant="date" title="2014 - 2018" />
        <p className="text-primary-600 font-medium text-sm sm:text-base ">
          Stanford University, Stanford, CA
        </p>
      </div>
      <div className="space-y-2">
        <Heading
          variant="entry"
          title="  Bachelor of Science in Computer Science"
        />
        <Heading variant="date" title="2014 - 2018" />
        <p className="text-primary-600 font-medium text-sm sm:text-base ">
          Stanford University, Stanford, CA
        </p>
      </div>
    </div>
  );
}
