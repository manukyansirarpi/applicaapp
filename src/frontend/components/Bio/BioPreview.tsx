import Heading from "../Resume/Heading";

export default function BioPreview() {
  return (
    <div className="space-y-2">
      <Heading title="Professional Summary" />
      <p className=" leading-relaxed text-base">
        Experienced software engineer with 8+ years of expertise in full-stack
        development, specializing in React, Node.js, and cloud technologies.
        Proven track record of delivering scalable solutions and leading
        development teams. Passionate about clean code, performance
        optimization, and mentoring junior developers.
      </p>
    </div>
  );
}
