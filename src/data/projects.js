import barberzPreview from '../assets/images/barberz.jpg';

export const featuredProjects = [
  {
    id: 'copilot-desk',
    number: '01',
    name: 'CoPilot Desk',
    subtitle: 'AI-Powered Notes & Task Manager',
    summary:
      'AI-powered notes and task management application that transforms notes into reviewable summaries and actionable tasks. Includes authentication, PostgreSQL database integration and Row Level Security.',
    highlights: [
      'Transforms notes into reviewable summaries and actionable tasks',
      'User authentication and protected workspace',
      'PostgreSQL database integration via Supabase',
      'Row Level Security for per-user data isolation',
      '21 passing automated tests with Vitest',
    ],
    meta: [
      { label: 'type', value: 'Full-stack web application' },
      { label: 'database', value: 'PostgreSQL · Supabase RLS' },
      { label: 'testing', value: '21 passing tests' },
    ],
    stack: ['React', 'Vite', 'PostgreSQL', 'Supabase', 'Gemini API', 'Vitest'],
    github: 'https://github.com/BafanaCode/copilot-desk',
    live: 'https://copilot-desk.vercel.app/',
    preview: {
      src: '/images/copilotdesk.png',
      alt: 'CoPilot Desk sign-in page for the AI-powered notes and task manager',
      url: 'copilot-desk.vercel.app',
    },
  },
  {
    id: 'alert24',
    number: '02',
    name: 'Alert24',
    subtitle: 'Emergency Management & Response System',
    summary:
      'Emergency reporting and response platform developed as my Advanced Diploma project. Features three role-based user types, emergency management, analytics and PDF reporting.',
    highlights: [
      'Three role-based user types with authentication',
      'Emergency incident reporting and lifecycle management',
      'Interactive dashboards, analytics and mapping',
      'PDF incident report generation',
      '141 passing automated tests with Jest',
    ],
    meta: [
      { label: 'type', value: 'Advanced Diploma project' },
      { label: 'result', value: '84%' },
      { label: 'testing', value: '141 passing tests' },
    ],
    stack: ['React', 'Firebase', 'Recharts', 'Leaflet', 'Jest'],
    github: 'https://github.com/BafanaCode/Emergency-Management-And-Response-System',
    live: 'https://alert24.vercel.app/',
    preview: {
      src: '/images/alert24-preview.png',
      alt: 'Alert24 emergency management and response platform',
      url: 'alert24.vercel.app',
      variant: 'lifecycle',
    },
    lifecycle: ['Reported', 'Assigned', 'En Route', 'On Scene', 'Resolved'],
  },
  {
    id: 'barberz',
    number: '03',
    name: 'BarberZ',
    subtitle: 'Kimberley Barber Booking System',
    summary:
      'Online barber appointment booking platform with customer and administrator functionality. Originally developed as a group academic project and subsequently independently redeveloped and extended.',
    highlights: [
      'Online customer appointment booking',
      'Administrator management functionality',
      'Originally built as a group academic project',
      'Independently redeveloped and extended',
    ],
    meta: [
      { label: 'type', value: 'Web booking platform' },
      { label: 'roles', value: 'Customer · Administrator' },
    ],
    stack: ['React', 'Firebase'],
    github: 'https://github.com/BafanaCode/barbershop-booking-system',
    live: 'https://barberz-six.vercel.app/',
    preview: { src: barberzPreview, alt: 'BarberZ landing page showing a barbershop interior', url: 'barberz-six.vercel.app' },
  },
];

export const otherProjects = [
  {
    id: 'restaurant-management-system',
    name: 'Restaurant Management System',
    description: 'Android application for managing restaurant orders, menus and table assignments.',
    stack: ['Android Studio', 'Firebase'],
    github: 'https://github.com/BafanaCode/restaurant-management-system',
  },
  {
    id: 'student-registration-system',
    name: 'Student Registration System',
    description: 'Desktop application for managing student enrolment records.',
    stack: ['Java', 'MySQL', 'XAMPP'],
    github: 'https://github.com/BafanaCode/Student-Support-Tutoring-System',
  },
  {
    id: 'virtual-keyboard',
    name: 'Virtual Keyboard',
    description: 'Browser-based interactive keyboard demonstrating DOM manipulation and frontend development.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/BafanaCode/virtual-keyboard',
  },
];
