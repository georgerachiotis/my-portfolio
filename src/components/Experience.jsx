import Section from './Section';

export default function Experience() {
  return <Section id="experience" number="05" title="Experience" intro="Professional experience.">
    <article className="timelineRow">
      <p className="timelineDate">Nov 2026 — Present</p>
      <div><h3>Volunteer Backend Developer</h3><p className="organization">FlameVerse AI · Remote</p>
        <ul className="experienceList">
          <li>Contributing to the development and maintenance of backend services for an AI-powered platform using Node.js, Express.js and Firebase / Firestore.</li>
          <li>Implementing backend features, business logic, REST API functionality and data processing solutions.</li>
          <li>Developing automated unit tests and resolving application issues to improve code quality, maintainability and reliability.</li>
          <li>Collaborating with a distributed development team through Git, GitHub, pull requests, code reviews and agile workflows.</li>
        </ul>
      </div>
    </article>
    <article className="timelineRow">
      <p className="timelineDate">Jun 2018 — Present</p>
      <div><h3>Officer</h3><p className="organization">Hellenic Army</p>
        <ul className="experienceList">
          <li>Led and coordinated teams in demanding operational environments, ensuring accountability and effective communication.</li>
          <li>Managed personnel, resources and operational planning under strict deadlines.</li>
          <li>Applied leadership, analytical problem-solving, adaptability and decision-making in changing circumstances.</li>
        </ul>
      </div>
    </article>
  </Section>;
}
