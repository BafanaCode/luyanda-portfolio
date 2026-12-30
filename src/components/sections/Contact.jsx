import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile.js';
import Reveal from '../ui/Reveal.jsx';

const links = [
  {
    label: 'email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    label: 'linkedin',
    value: 'luyanda-bafana-nhlapho',
    href: profile.linkedin,
    external: true,
  },
  {
    label: 'github',
    value: 'BafanaCode',
    href: profile.github,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__layout">
        <Reveal>
          <p className="eyebrow">05 / contact</p>
          <h2 className="contact__title" id="contact-title">
            Get in touch<span className="accent">.</span>
          </h2>
          <p className="contact__text">
            Open to graduate and junior software developer roles, as well as project enquiries.
          </p>
        </Reveal>

        <Reveal as="dl" className="contact__list" delay={100}>
          {links.map(({ label, value, href, external }) => (
            <div key={label} className="contact__row">
              <dt className="contact__label mono">{label}</dt>
              <dd>
                <a
                  className="contact__link"
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span>{value}</span>
                  {external && <ArrowUpRight className="contact__arrow" size={16} aria-hidden="true" />}
                </a>
              </dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
