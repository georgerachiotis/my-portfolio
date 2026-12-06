import { training } from '../data/profile';
import Section from './Section';

export default function Education() {
  return (
    <Section id="education" number="04" title="Education & training" intro="Continuing to learn.">
      <article className="timelineRow">
        <p className="timelineDate">Mar 2026 — Present · Remote</p>
        <div>
          <span className="badge current">In progress</span>
          <h3>Coding Factory</h3>
          <p className="organization">Athens University of Economics and Business (AUEB)</p>
          <p>Certificate in Full-Stack Software Development</p>
        </div>
      </article>
      <article className="timelineRow">
        <p className="timelineDate">Sep 2014 — Jun 2018</p>
        <div>
          <h3>Hellenic Army Academy</h3>
          <p className="organization">Bachelor's Degree</p>
          <p>Military Science and Operational Studies</p>
        </div>
      </article>
      <details className="training">
        <summary>
          Additional training
          <span className="small">Java, web development &amp; databases</span>
          <span className="detailsIcon" aria-hidden="true">+</span>
        </summary>
        <div className="trainingGrid">
          {training.map((group) => (
            <div key={group.provider}>
              <h3>{group.provider}</h3>
              <ul>{group.courses.map((course) => <li key={course}>{course}</li>)}</ul>
            </div>
          ))}
        </div>
      </details>
    </Section>
  );
}
