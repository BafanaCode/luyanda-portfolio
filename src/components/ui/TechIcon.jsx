import { Cloud, Code2, Database, Flame, FlaskConical, MonitorSmartphone, Server, Smartphone, Zap } from 'lucide-react';

const svgProps = {
  width: 15,
  height: 15,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

const icons = {
  JavaScript: () => (
    <svg {...svgProps}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M10.5 11v4.5a2 2 0 0 1-3.5 1.3" />
      <path d="M14.5 16.5c.6.6 1.5.9 2.4.7 1-.2 1.6-.9 1.6-1.7 0-1-.7-1.4-1.8-1.8-1-.3-1.7-.7-1.7-1.6 0-.9.8-1.6 1.8-1.6.8 0 1.4.2 1.9.7" />
    </svg>
  ),
  Java: () => (
    <svg {...svgProps}>
      <path d="M6 12h9a3 3 0 0 1 0 6H8a4 4 0 0 1-4-4v-2h2Z" />
      <path d="M15 12h2.5a2 2 0 0 1 0 4H15" />
      <path d="M7 20h10" />
      <path d="M9 8c0-1.5 2-2 2-3.5M13 8c0-1.5 2-2 2-3.5" />
    </svg>
  ),
  Python: () => (
    <svg {...svgProps}>
      <path d="M12 3c-3 0-4 1.2-4 3v2h4v1H6.5C4.5 9 3 10.5 3 13s1.5 4 3.5 4H8v-2.2c0-1.5 1.2-2.8 2.8-2.8h4.4c1.2 0 2.3-1 2.3-2.2V6c0-1.8-1.5-3-5.5-3Z" />
      <path d="M12 21c3 0 4-1.2 4-3v-2h-4v-1h5.5c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H16v2.2c0 1.5-1.2 2.8-2.8 2.8H8.8c-1.2 0-2.3 1-2.3 2.2V18c0 1.8 1.5 3 5.5 3Z" />
    </svg>
  ),
  SQL: () => <Database size={15} aria-hidden="true" />,
  HTML: () => (
    <svg {...svgProps}>
      <path d="m4 3 1.5 15L12 21l6.5-3L20 3H4Z" />
      <path d="M8.5 8h7l-.3 3.5h-6.4l.3 3.2 2.9.9 2.9-.9.2-2" />
    </svg>
  ),
  CSS: () => (
    <svg {...svgProps}>
      <path d="m4 3 1.5 15L12 21l6.5-3L20 3H4Z" />
      <path d="M8 8h8l-.5 5.5-3.5 1.2-3.5-1.2" />
    </svg>
  ),
  React: () => (
    <svg {...svgProps}>
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  ),
  Vite: () => <Zap size={15} aria-hidden="true" />,
  'Responsive web development': () => <MonitorSmartphone size={15} aria-hidden="true" />,
  Firebase: () => <Flame size={15} aria-hidden="true" />,
  Firestore: () => <Database size={15} aria-hidden="true" />,
  PostgreSQL: () => <Database size={15} aria-hidden="true" />,
  MySQL: () => <Database size={15} aria-hidden="true" />,
  Supabase: () => (
    <svg {...svgProps}>
      <path d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z" />
    </svg>
  ),
  Vercel: () => (
    <svg {...svgProps}>
      <path d="M12 4 21 19H3L12 4Z" />
    </svg>
  ),
  'REST APIs': () => <Cloud size={15} aria-hidden="true" />,
  'Django REST Framework': () => <Server size={15} aria-hidden="true" />,
  Git: () => (
    <svg {...svgProps}>
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="8" r="2" />
      <circle cx="6" cy="18" r="2" />
      <path d="M6 8v8M16 8H9a3 3 0 0 0-3 3" />
    </svg>
  ),
  GitHub: () => (
    <svg {...svgProps}>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  ),
  Jest: () => <FlaskConical size={15} aria-hidden="true" />,
  Vitest: () => <FlaskConical size={15} aria-hidden="true" />,
  'React Testing Library': () => <FlaskConical size={15} aria-hidden="true" />,
  'Android SDK': () => <Smartphone size={15} aria-hidden="true" />,
  'Android Studio': () => <Smartphone size={15} aria-hidden="true" />,
  XAMPP: () => <Server size={15} aria-hidden="true" />,
};

export default function TechIcon({ name }) {
  const Icon = icons[name];
  return (
    <span className="chip__icon" aria-hidden="true">
      {Icon ? <Icon /> : <Code2 size={15} />}
    </span>
  );
}
