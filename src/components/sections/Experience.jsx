import Section from '../layout/Section.jsx';
import ExperienceTimeline from './ExperienceTimeline.jsx';
import { CertificationList, EducationList } from './EducationAndCertifications.jsx';

/** Experience, education and certifications share one section and navigation entry. */
export default function Experience() {
  return (
    <Section id="experience" label="04 / experience & education" title="Background." className="experience">
      <div className="experience__layout">
        <div>
          <h3 className="subheading mono">experience</h3>
          <ExperienceTimeline />
        </div>
        <div className="experience__side">
          <div>
            <h3 className="subheading mono">education</h3>
            <EducationList />
          </div>
          <div>
            <h3 className="subheading mono">certifications</h3>
            <CertificationList />
          </div>
        </div>
      </div>
    </Section>
  );
}
