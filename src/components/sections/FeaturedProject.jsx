import { ExternalLink } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import TagList from '../ui/TagList.jsx';
import { GithubIcon } from '../ui/BrandIcons.jsx';
import ProjectPreview from './ProjectPreview.jsx';

export default function FeaturedProject({ project, flipped }) {
  const { number, name, subtitle, summary, highlights, meta, stack, github, live, preview, lifecycle } = project;

  return (
    <Reveal as="article" className={`project ${flipped ? 'project--flipped' : ''}`}>
      <div className="project__media">
        <span className="project__number mono" aria-hidden="true">{number}</span>
        <ProjectPreview preview={preview} lifecycle={lifecycle} name={name} />
      </div>

      <div className="project__content">
        <p className="project__kicker mono">featured / {number}</p>
        <h3 className="project__name">{name}</h3>
        <p className="project__subtitle">{subtitle}</p>
        <p className="project__summary">{summary}</p>

        <dl className="project__meta mono">
          {meta.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="project__highlights">
          {highlights.map((item, idx) => (
            <li key={item} style={{ '--item-index': idx }}>{item}</li>
          ))}
        </ul>

        <TagList items={stack} label={`${name} technology stack`} />

        {(live || github) && (
          <div className="project__links">
            {live && (
              <Button href={live} external variant="primary" icon={ExternalLink} aria-label={`Open ${name} live application`}>
                Live demo
              </Button>
            )}
            {github && (
              <Button href={github} external variant="ghost" icon={GithubIcon} aria-label={`View ${name} source on GitHub`}>
                Source
              </Button>
            )}
          </div>
        )}
      </div>
    </Reveal>
  );
}
