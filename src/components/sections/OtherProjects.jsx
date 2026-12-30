import { ArrowUpRight } from 'lucide-react';
import { otherProjects } from '../../data/projects.js';
import Reveal from '../ui/Reveal.jsx';
import TagList from '../ui/TagList.jsx';

export default function OtherProjects() {
  return (
    <div className="other-projects">
      <Reveal as="h3" className="other-projects__title mono">more.projects</Reveal>
      <ul className="other-projects__list">
        {otherProjects.map((project, i) => (
          <Reveal as="li" key={project.id} delay={i * 70}>
            {project.github ? (
              <a className="other-project" href={project.github} target="_blank" rel="noopener noreferrer">
                <span className="other-project__main">
                  <span className="other-project__name">{project.name}</span>
                  <span className="other-project__desc">{project.description}</span>
                </span>
                <TagList items={project.stack} label={`${project.name} technology stack`} />
                <ArrowUpRight className="other-project__arrow" size={20} aria-label="View on GitHub" />
              </a>
            ) : (
              <div className="other-project other-project--static">
                <span className="other-project__main">
                  <span className="other-project__name">{project.name}</span>
                  <span className="other-project__desc">{project.description}</span>
                </span>
                <TagList items={project.stack} label={`${project.name} technology stack`} />
              </div>
            )}
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
