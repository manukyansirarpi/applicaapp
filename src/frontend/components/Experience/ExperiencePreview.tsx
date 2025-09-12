import Heading from "../Resume/Heading";

export default function ExperiencePreview() {
  return (
    <div className="space-y-4">
      <Heading title="Professional Experience" />
      <div className="space-y-2">
        <Heading variant="entry" title="Senior Software Engineer" />
        <Heading variant="date" title="2021 - present" />
        <p className="text-primary-600 font-medium mb-2 text-sm sm:text-base ">
          TechCorp Inc., San Francisco, CA
        </p>
        <ul className="list-disc list-inside ">
          <li>
            Led development of microservices architecture serving 1M+ users
          </li>
          <li>Mentored 5 junior developers and conducted code reviews</li>
          <li>Improved application performance by 40% through optimization</li>
          <li>Implemented CI/CD pipelines reducing deployment time by 60%</li>
        </ul>
      </div>
      <div className="space-y-2">
        <Heading variant="entry" title="Software Engineer" />
        <Heading variant="date" title="2018 - 2021" />
        <Heading variant="company" title="StartupXYZ, San Francisco, CA" />
        <ul className="list-disc list-inside ">
          <li>Developed full-stack web applications using React and Node.js</li>
          <li>Collaborated with design team to implement responsive UI/UX</li>
          <li>Participated in agile development process with 2-week sprints</li>
          <li>Contributed to open-source projects and technical blog</li>
        </ul>
      </div>
    </div>
  );
}
