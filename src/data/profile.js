export const profile = {
  name: 'Luyanda Nhlapho',
  displayName: 'LUYANDA NHLAPHO',
  brand: 'luyanda.dev',
  title: 'Graduate Software Developer',
  location: 'Kimberley, Northern Cape, South Africa',
  email: 'bafananhlapho20@gmail.com',
  phone: '082 813 9008',
  phoneHref: 'tel:+27828139008',
  github: 'https://github.com/BafanaCode',
  linkedin: 'https://www.linkedin.com/in/luyanda-bafana-nhlapho/',
  /** Drop your portrait at public/images/profile.jpg (also checks .jpeg) — a placeholder shows until it exists. */
  photo: '/images/profile.jpg',
  photoFallbacks: ['/images/profile.jpeg'],
  /** Place the approved CV PDF at public/files/Luyanda_Nhlapho_CV.pdf. */
  cv: { href: '/files/Luyanda_Nhlapho_CV.pdf', filename: 'Luyanda_Nhlapho_CV.pdf' },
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
  lead: 'I am an ICT graduate with a background in Applications Development and practical experience building software across web, mobile and desktop platforms.',
  paragraphs: [
    'I enjoy solving problems through software, exploring new technologies and developing applications that address real-world needs. My experience includes working with React, Firebase, Java, Python and SQL, alongside collaborative development exposure through CyberM8.',
    'Beyond coursework, I have built full applications for real contexts, from an emergency response platform to a booking system for a barbershop in Kimberley, and supported fellow ICT students as a student assistant.',
  ],
  facts: [
    { label: 'based', value: 'Kimberley, South Africa' },
    { label: 'education', value: 'Advanced Diploma in ICT: Applications Development' },
    { label: 'platforms', value: 'Web · Mobile · Desktop' },
    { label: 'status', value: 'Open to opportunities' },
  ],
};
