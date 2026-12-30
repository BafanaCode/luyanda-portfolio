export const profile = {
  name: 'Luyanda Nhlapho',
  displayName: 'LUYANDA NHLAPHO',
  brand: 'luyanda.dev',
  title: 'Graduate Software Developer',
  location: 'Kimberley, Northern Cape, South Africa',
  email: 'bafananhlapho20@gmail.com',
  github: 'https://github.com/BafanaCode',
  linkedin: 'https://www.linkedin.com/in/luyanda-bafana-nhlapho/',
  /** Drop your portrait at public/images/profile.jpg (also checks .jpeg) — a placeholder shows until it exists. */
  photo: '/images/profile.jpg',
  photoFallbacks: ['/images/profile.jpeg'],
  intro:
    'Building practical software solutions through thoughtful engineering and modern technologies.',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const terminalInit = {
  command: 'visitor@luyanda ~ % initialize_profile',
  steps: [
    { tag: 'OK', text: 'Loading developer profile...' },
    { tag: 'OK', text: 'Initializing project showcase...' },
    { tag: 'OK', text: 'Connecting professional links...' },
    { tag: 'READY', text: 'Welcome.' },
  ],
};

export const aboutContent = {
  lead: "I'm an ICT Applications Development graduate from Sol Plaatje University. My work centres on building applications, understanding how different technologies fit together and finding practical ways to solve problems through code.",
  paragraphs: [
    "I've worked with React, JavaScript, Java, Python and SQL across projects including an emergency response platform, a barber booking system and, more recently, an AI-powered notes and task manager built with Supabase and PostgreSQL.",
    "I'm currently part of the volunteer development team at CyberM8, a South African cybersecurity non-profit, where I'm gaining experience working alongside other developers. Outside of coding, I've spent time tutoring ICT students and helping organise university eSports activities.",
  ],
  facts: [
    { label: 'education', value: 'Advanced Diploma in ICT: Applications Development' },
    { label: 'platforms', value: 'Web · Mobile · Desktop' },
    { label: 'status', value: 'Open to opportunities' },
  ],
};
