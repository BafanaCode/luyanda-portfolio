# Luyanda Nhlapho — Developer Portfolio

Personal developer portfolio for **Luyanda Nhlapho**, a Graduate Software Developer based in Kimberley, Northern Cape, South Africa. Built with React 19 and Vite to present software projects, technical skills, education, and experience in a clean, responsive single-page layout.

## About

I am an ICT graduate from Sol Plaatje University (Advanced Diploma in ICT: Applications Development, NQF Level 7) with practical experience building software across web, mobile, and desktop platforms. Alongside academic and personal projects, I have collaborative software development exposure as a Volunteer Software Developer at the CyberM8 Initiative and experience supporting first- and second-year ICT students through the FASSET Student Assistant Programme.

## Featured Projects

### 01 — Alert24 (Emergency Management and Response System)

A web-based emergency management platform designed to support incident reporting, tracking, and response coordination across a five-stage lifecycle (`Reported → Assigned → En Route → On Scene → Resolved`).

- **Capabilities:** Incident reporting and tracking, real-time Firestore updates, user authentication with role-based access, interactive dashboards and data visualisation, Firestore security rules, and PDF incident report generation.
- **Stack:** React, JavaScript, Firebase, Firestore, Recharts, Jest, React Testing Library
- **Live Demo:** [alert24.vercel.app](https://alert24.vercel.app/)
- **Repository:** [github.com/BafanaCode/Emergency-Management-And-Response-System](https://github.com/BafanaCode/Emergency-Management-And-Response-System)

### 02 — BarberZ (Barbershop Booking and Operations Platform)

A full-stack barbershop booking, shop operations, and product management platform developed for a South African barbershop.

- **Capabilities:** Customer appointment booking, real-time booking slot availability, customer/barber/administrator interfaces, shop and service management, product management, appointment and order receipts, business analytics, and interactive shop location.
- **Stack:** React 19, JavaScript, Firebase, Firestore, React Router, Recharts, Leaflet, jsPDF, Jest, React Testing Library
- **Live Demo:** [barberz-six.vercel.app](https://barberz-six.vercel.app/)
- **Repository:** [github.com/BafanaCode/barbershop-booking-system](https://github.com/BafanaCode/barbershop-booking-system)

The portfolio also links to additional repositories on GitHub, including a Java/Android **Restaurant Management System**, **EA Sports FC24 Player Analysis** (Python/Pandas), and a React **Virtual Keyboard**.

## Technical Stack

### Portfolio Website
- **Framework & Build:** React 19 (`react`, `react-dom`), Vite 8 (`@vitejs/plugin-react`), JavaScript (ES modules)
- **Styling:** Modular CSS3 with centralised design tokens (`src/styles/variables.css`)
- **Icons & Typography:** `lucide-react`, local SVG brand icons (`BrandIcons.jsx`, `TechIcon.jsx`), Inter, and JetBrains Mono

### Featured Project Stacks
- **Frontend & Visualisation:** React, React Router, Recharts, Leaflet, jsPDF
- **Backend & Data:** Firebase Authentication, Cloud Firestore, MySQL, Django REST Framework
- **Languages & Tooling:** JavaScript, Java, Python, SQL, HTML, CSS, Jest, React Testing Library, Android Studio, Git, GitHub

## Features

- **Light & Dark Theme Switcher:** Defaults to dark mode on first visit, persists user preference in `localStorage` (`portfolio-theme`), updates `<meta name="theme-color">`, and prevents theme flicker before first paint.
- **Terminal-Inspired Hero:** Progressive command-line initialization sequence (`TerminalIntro.jsx`) with a blinking cursor, availability indicator, and portrait frame (`public/images/profile.jpg` with `.jpeg` and `LN` placeholder fallbacks).
- **Flagship Project Showcases:** Alternating desktop layouts with browser-framed application screenshots (`public/images/alert24-preview.png` and `src/assets/images/barberz.jpg`), live status indicators, and graceful fallbacks.
- **Interactive Skills & Background:** Categorised skills with custom icons and staggered reveal animations, plus a timeline separating software development, academic support, eSports leadership, education, and certifications.
- **CV Download Validation:** Checks for `public/files/Luyanda_Nhlapho_CV.pdf` via a `HEAD` request (`useAssetAvailable.js`) before enabling the download button so missing files never trigger broken downloads.
- **Responsive & Accessible:** Adapts across desktop, tablet, and mobile viewports with a full-screen mobile navigation drawer, keyboard focus states, skip link, and full `@media (prefers-reduced-motion: reduce)` support.

## Project Structure

```text
portfolio/
├── public/
│   ├── files/
│   │   └── Luyanda_Nhlapho_CV.pdf
│   └── images/
│       ├── alert24-preview.png
│       └── profile.jpeg
├── src/
│   ├── assets/images/
│   │   └── barberz.jpg
│   ├── components/
│   │   ├── layout/          # Footer, Section wrapper
│   │   ├── navigation/      # Responsive Navbar & theme toggle
│   │   ├── sections/        # Hero, About, Projects, Skills, Experience, Contact
│   │   └── ui/              # Button, DownloadCvButton, Reveal, TagList, Icons
│   ├── data/                # profile.js, projects.js, skills.js, experience.js
│   ├── hooks/               # useActiveSection.js, useAssetAvailable.js, useTheme.js
│   ├── styles/              # variables.css, global.css, animations.css, section CSS
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites
- Node.js (v18 or newer recommended) and npm

### Installation & Local Development

```bash
git clone <your-repository-url>
cd portfolio
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

## Deployment

Running `npm run build` outputs a static production bundle to `dist/`. You can deploy the `dist/` directory—or connect the repository directly with build command `npm run build` and output directory `dist`—to any static hosting provider such as Vercel, Netlify, or Cloudflare Pages.

## Contact

- **LinkedIn:** [linkedin.com/in/luyanda-bafana-nhlapho](https://www.linkedin.com/in/luyanda-bafana-nhlapho/)
- **GitHub:** [github.com/BafanaCode](https://github.com/BafanaCode)
- **Email:** [bafananhlapho20@gmail.com](mailto:bafananhlapho20@gmail.com)
- **Location:** Kimberley, Northern Cape, South Africa
