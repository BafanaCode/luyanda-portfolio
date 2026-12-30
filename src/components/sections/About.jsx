import { aboutContent } from '../../data/profile.js';
import Reveal from '../ui/Reveal.jsx';
import Section from '../layout/Section.jsx';

export default function About() {
  const { lead, paragraphs, facts } = aboutContent;

  return (
    <Section id="about" label="01 / about" title="More than just code." className="about">
      <div className="about__layout">
        <div className="about__body">
          <Reveal as="p" className="about__lead">{lead}</Reveal>
          {paragraphs.map((text, i) => (
            <Reveal as="p" key={text} className="about__text" delay={80 + i * 70}>{text}</Reveal>
          ))}
        </div>

        <Reveal as="dl" className="about__facts" delay={100}>
          {facts.map((fact) => (
            <div key={fact.label} className="about__fact">
              <dt className="mono">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
