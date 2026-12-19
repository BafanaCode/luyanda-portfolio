import { Award, GraduationCap } from 'lucide-react';
import { certifications, education } from '../../data/experience.js';
import Reveal from '../ui/Reveal.jsx';

export function EducationList() {
  return (
    <ul className="edu-list">
      {education.map((item, i) => (
        <Reveal as="li" key={item.id} className="edu" delay={i * 80}>
          <GraduationCap className="edu__icon" size={22} aria-hidden="true" />
          <div>
            <p className="edu__level mono">{item.level}</p>
            <h4 className="edu__name">{item.qualification}</h4>
            <p className="edu__school">{item.institution}</p>
          </div>
          <span className={`edu__status mono ${item.status === 'Completed' ? 'is-complete' : ''}`}>{item.status}</span>
        </Reveal>
      ))}
    </ul>
  );
}

export function CertificationList() {
  return (
    <ul className="cert-list">
      {certifications.map((cert, i) => (
        <Reveal as="li" key={cert.id} className="cert" delay={i * 60}>
          <Award className="cert__icon" size={20} aria-hidden="true" />
          <div>
            <h4 className="cert__name">{cert.name}</h4>
            <p className="cert__issuer">{cert.issuer}</p>
          </div>
          <span className="cert__year mono">{cert.year}</span>
        </Reveal>
      ))}
    </ul>
  );
}
