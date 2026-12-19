import { ArrowDown, FolderOpen } from 'lucide-react';
import { profile } from '../../data/profile.js';
import Button from '../ui/Button.jsx';
import DownloadCvButton from '../ui/DownloadCvButton.jsx';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx';
import ProfilePhoto from './ProfilePhoto.jsx';
import TerminalIntro from './TerminalIntro.jsx';

export default function Hero() {
  const [first, last] = profile.displayName.split(' ');

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__grid-bg" />
        <div className="hero__ambient" />
        <span className="hero__axis hero__axis--h" />
        <span className="hero__axis hero__axis--v" />
      </div>

      <div className="hero__inner container">
        <div className="hero__copy">
          <div className="hero__meta enter" style={{ '--enter-delay': '80ms' }}>
            <TerminalIntro />
            <div className="hero__status-row">
              <p className="hero__status mono">
                <span className="status-dot" /> STATUS: OPEN TO OPPORTUNITIES
              </p>
              <span className="hero__cmd-hint mono" aria-hidden="true">$ whoami</span>
              <span className="hero__cmd-hint mono" aria-hidden="true">$ profile.status --online</span>
            </div>
          </div>

          <h1 className="hero__title" aria-label={`${profile.displayName}, ${profile.title}`}>
            <span className="hero__name enter" style={{ '--enter-delay': '220ms' }}>{first}</span>
            <span className="hero__name hero__name--outline enter" style={{ '--enter-delay': '320ms' }}>
              {last}<span className="accent">.</span>
            </span>
            <span className="hero__role enter" style={{ '--enter-delay': '420ms' }}>
              <span className="hero__role-tag mono">role</span> {profile.title}
            </span>
          </h1>

          <p className="hero__intro enter" style={{ '--enter-delay': '500ms' }}>{profile.intro}</p>

          <div className="hero__actions enter" style={{ '--enter-delay': '580ms' }}>
            <Button href="#projects" variant="primary" icon={FolderOpen}>Explore Projects</Button>
            <DownloadCvButton />
            <div className="hero__socials">
              <a className="icon-link" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <GithubIcon />
              </a>
              <a className="icon-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <LinkedinIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="hero__photo enter" style={{ '--enter-delay': '360ms' }}>
          <ProfilePhoto />
        </div>
      </div>

      <a className="hero__scroll mono enter" style={{ '--enter-delay': '680ms' }} href="#about" aria-label="Scroll to About">
        scroll <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
