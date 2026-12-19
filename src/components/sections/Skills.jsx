import { skillGroups } from '../../data/skills.js';
import Reveal from '../ui/Reveal.jsx';
import TechIcon from '../ui/TechIcon.jsx';
import Section from '../layout/Section.jsx';

export default function Skills() {
  return (
    <Section id="skills" label="03 / skills" title="Tools I work with." className="skills">
      <div className="skills__list">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} className="skill-group" delay={i * 60}>
            <div>
              <h3 className="skill-group__title">{group.title}</h3>
              <p className="skill-group__cmd mono">$ ls {group.command}/</p>
            </div>
            <ul className="skill-group__items">
              {group.items.map((item, j) => (
                <li
                  key={item}
                  className="chip mono"
                  style={{ '--chip-index': j }}
                  tabIndex={0}
                >
                  <TechIcon name={item} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
