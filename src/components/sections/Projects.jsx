import { featuredProjects } from '../../data/projects.js';
import Section from '../layout/Section.jsx';
import FeaturedProject from './FeaturedProject.jsx';
import OtherProjects from './OtherProjects.jsx';

export default function Projects() {
  return (
    <Section id="projects" label="02 / projects" title="Selected work." className="projects">
      <div className="projects__list">
        {featuredProjects.map((project, i) => (
          <FeaturedProject key={project.id} project={project} flipped={i % 2 === 1} />
        ))}
      </div>
      <OtherProjects />
    </Section>
  );
}
