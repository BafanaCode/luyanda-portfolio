import { Code2, Gamepad2, Users } from 'lucide-react';
import { experience } from '../../data/experience.js';
import Reveal from '../ui/Reveal.jsx';

const kindMeta = {
  software: { Icon: Code2, label: 'software development' },
  support: { Icon: Users, label: 'academic support' },
  esports: { Icon: Gamepad2, label: 'esports leadership' },
};

export default function ExperienceTimeline() {
  return (
    <ol className="timeline">
      {experience.map((item, i) => {
        const { Icon, label } = kindMeta[item.kind];
        return (
          <Reveal as="li" key={item.id} className={`timeline__item timeline__item--${item.kind}`} delay={i * 80}>
            <span className="timeline__marker" aria-hidden="true"><Icon size={16} /></span>
            <p className="timeline__period mono">{item.period}</p>
            <h4 className="timeline__role">{item.role}</h4>
            <p className="timeline__org">{item.organisation} <span className="timeline__kind mono">/ {label}</span></p>
            {item.description && <p className="timeline__desc">{item.description}</p>}
            {item.points.length > 0 && (
              <ul className="timeline__points">
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            )}
          </Reveal>
        );
      })}
    </ol>
  );
}
