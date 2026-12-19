import barberzPreview from '../assets/images/barberz.jpg';

export const featuredProjects = [
  {
    id: 'alert24',
    number: '01',
    name: 'Alert24',
    subtitle: 'Emergency Management and Response System',
    summary:
      'A web-based emergency management platform designed to support incident reporting, tracking and response coordination.',
    highlights: [
      'Incident reporting and tracking',
      'Real-time Firestore updates',
      'User authentication with role-based access',
      'Interactive dashboards and data visualisation',
      'Firestore security rules',
      'PDF incident report generation',
    ],
    meta: [
      { label: 'type', value: 'Web application' },
      { label: 'workflow', value: 'Five-stage incident lifecycle' },
    ],
    stack: ['React', 'JavaScript', 'Firebase', 'Firestore', 'Recharts', 'Jest', 'React Testing Library'],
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
    number: '02',
    name: 'BarberZ',
    subtitle: 'Barbershop Booking and Operations Platform',
    summary:
      'A full-stack barbershop booking, shop operations and product management platform developed for a South African barbershop.',
    highlights: [
      'Customer appointment booking',
      'Real-time booking slot availability',
      'Customer, barber and administrator interfaces',
      'Shop and service management',
      'Product management',
      'Appointment and order receipts',
      'Business analytics',
      'Interactive shop location',
    ],
    meta: [
      { label: 'type', value: 'Full-stack web platform' },
      { label: 'roles', value: 'Customer · Barber · Admin' },
      { label: 'operations', value: 'Shop & service · Product management' },
    ],
    stack: [
      'React 19',
      'JavaScript',
      'Firebase',
      'Firestore',
      'React Router',
      'Recharts',
      'Leaflet',
      'jsPDF',
      'Jest',
      'React Testing Library',
    ],
    github: 'https://github.com/BafanaCode/barbershop-booking-system',
    live: 'https://barberz-six.vercel.app/',
    preview: { src: barberzPreview, alt: 'BarberZ landing page showing a barbershop interior', url: 'barberz-six.vercel.app' },
  },
];

export const otherProjects = [
  {
    id: 'restaurant-management-system',
    name: 'Restaurant Management System',
    description: 'Android app for managing restaurant operations, built as an academic introduction to Android development.',
    stack: ['Java', 'Android SDK', 'Gradle'],
    github: 'https://github.com/BafanaCode/restaurant-management-system',
  },
  {
    id: 'fc24-analysis',
    name: 'EA Sports FC24 Player Analysis',
    description: 'Exploratory data analysis and visualisation of the FC24 male players dataset.',
    stack: ['Python', 'Pandas', 'Jupyter'],
    github: 'https://github.com/BafanaCode/Advanced-Data-Analysis-and-Visualization-fc24-analysis',
  },
  {
    id: 'virtual-keyboard',
    name: 'Virtual Keyboard',
    description: 'Browser-based on-screen keyboard with live text output, built to practise React state and events.',
    stack: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/BafanaCode/virtual-keyboard',
  },
];
