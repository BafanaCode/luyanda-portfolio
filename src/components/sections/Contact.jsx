import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../../data/profile.js';
import Button from '../ui/Button.jsx';
import DownloadCvButton from '../ui/DownloadCvButton.jsx';
import Reveal from '../ui/Reveal.jsx';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx';

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref, Icon: Phone },
  { label: 'LinkedIn', value: 'luyanda-bafana-nhlapho', href: profile.linkedin, Icon: LinkedinIcon, external: true },
  { label: 'GitHub', value: 'BafanaCode', href: profile.github, Icon: GithubIcon, external: true },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__layout">
        <Reveal>
          <p className="eyebrow">05 / contact</p>
          <h2 className="contact__title" id="contact-title">
            Let’s build something<span className="accent">.</span>
            <span className="cursor cursor--large" aria-hidden="true" />
          </h2>
          <p className="contact__text">
            I am open to graduate and junior software development opportunities. If you have a role, a project or a
            question, I would be glad to hear from you.
          </p>
          <p className="contact__location mono"><MapPin size={14} aria-hidden="true" /> {profile.location}</p>
          <div className="contact__actions">
            <Button href={`mailto:${profile.email}`} icon={ArrowRight}>Say hello</Button>
            <DownloadCvButton />
          </div>
        </Reveal>

        <Reveal as="ul" className="contact__channels" delay={120}>
          {channels.map(({ label, value, href, Icon, external }) => (
            <li key={label}>
              <a className="channel" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <Icon className="channel__icon" size={20} aria-hidden="true" />
                <span className="channel__text">
                  <span className="channel__label mono">{label}</span>
                  <span className="channel__value">{value}</span>
                </span>
                <ArrowRight className="channel__arrow" size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
