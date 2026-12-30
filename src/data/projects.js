import barberzPreview from '../assets/images/barberz.jpg';

export const featuredProjects = [
  {
    id: 'copilot-desk',
    number: '01',
    name: 'CoPilot Desk',
    subtitle: 'AI-Powered Notes & Task Manager',
    summary:
      'AI-powered notes and task manager with user authentication, protected workspaces and per-user data isolation through Row Level Security.',
    highlights: [
      'Converts free-form notes into reviewable summaries and actionable tasks using the Gemini API',
      'Structured task tracking linked back to source notes',
      'Automated test suite written with Vitest',
      'Frontend built with React and Vite, deployed on Vercel',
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
      'Emergency response platform developed as my Advanced Diploma project, supporting incident reporting, role-based access, response tracking and operational reporting.',
    highlights: [
      'Three role-based user types with tailored workflows',
      'Five-stage incident lifecycle from report to resolution',
      'Analytics dashboards built with Recharts',
      'Location mapping via Leaflet',
      'Exportable PDF incident reports',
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
      'Online barber booking platform with customer appointment scheduling and administrator functionality. Originally developed as a group project and later independently redeveloped and extended.',
    highlights: [
      'Real-time slot availability backed by Firebase',
      'Service, schedule and booking management for admins',
      'Responsive interface across desktop and mobile',
    ],
    meta: [
      { label: 'type', value: 'Web booking platform' },
      { label: 'roles', value: 'Customer · Administrator · Barber' },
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
