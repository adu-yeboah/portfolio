import {
  Code2,
  Database,
  GitBranch,
  CloudUpload,
  Github,
  Mail,
  Linkedin,
  Phone,
  MapPin,
} from "lucide-react";

export const navigationItems = [
  { href: "#home", label: "Home" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const skills = [
  {
    category: "Frontend & Mobile",
    icon: Code2,
    items: [
      "React.js",
      "Next.js (SSR)",
      "React Native",
      "Expo",
      "TypeScript",
    ],
  },
  {
    category: "Backend & Databases",
    icon: Database,
    items: [
      "Node.js",
      "REST APIs",
      "WebSockets",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    category: "Testing & CI/CD",
    icon: GitBranch,
    items: [
      "Jest",
      "React Testing Library",
      "GitHub Actions",
      "ESLint",
      "Prettier",
    ],
  },
  {
    category: "Integrations & Deployment",
    icon: CloudUpload,
    items: [
      "Stripe",
      "PayStack",
      "Hubtel",
      "Google OAuth",
      "Gemini API",
      "Vercel",
      "AWS",
      "Azure",
    ],
  },
];

export const experiences = [
  {
    company: "Cognize Corporation",
    role: "Full-Stack Developer",
    period: "2025 – Present",
    description:
      "Build and maintain two production cross-platform apps (iOS & Android) — Bestrator (job matching) and Tenscit (academic document analysis) — shipping updates to both the App Store and Google Play.",
    achievements: [
      "Own the full release cycle end-to-end: EAS builds, store submissions, versioning, and release notes for both platforms.",
      "Built subscription systems combining Stripe (Android) and iOS In-App Purchases, including sandbox/production environment detection and backend receipt verification.",
      "Implemented authentication with OTP verification, role-based access control, and secure token management.",
      "Built real-time quota enforcement and offline-first data persistence for AI-analysis features.",
      "Wrote end-to-end and component tests with Jest and React Testing Library for critical flows such as registration and resource entitlement.",
      "Enforced type safety across 50+ components per app using TypeScript strict mode, ESLint, and Prettier.",
    ],
  },
  {
    company: "Bilo Tech Ltd., Tema",
    role: "Frontend Developer (Mobile & Web)",
    period: "Aug – Oct 2024",
    description:
      "Built a React Native food-ordering and menu-browsing app UI focused on performance and usability.",
    achievements: [
      "Integrated the Hubtel payment gateway for secure in-app payments.",
      "Connected REST APIs for authentication and real-time order updates in collaboration with backend engineers.",
      "Implemented map-based features for location selection, delivery tracking, and order flow.",
    ],
  },
  {
    company: "Self-Employed",
    role: "Freelance Full-Stack Engineer",
    period: "2023 – 2024",
    description:
      "Architected and delivered production mobile and web applications across fintech, e-commerce, and ride-hailing as the sole engineer or team lead.",
    achievements: [
      "Developed a two-sided ride-hailing marketplace featuring live driver/rider location tracking and real-time trip status via WebSockets, APNs/FCM push notifications, and deep linking.",
      "Architected multi-tenant security layers with stringent Role-Based Access Control (RBAC) across tiered user categories to guarantee data isolation.",
      "Engineered subscription and entitlement frameworks with Stripe; developed resilient, idempotent webhook logic to eliminate duplicate billing events.",
      "Orchestrated third-party OAuth integrations with secure token persistence, automated refresh cycles, and session recovery workflows.",
      "Implemented CI/CD quality gates via GitHub Actions — strict linting, type-checking, and automated testing to safeguard production deploys.",
      "Audited and hardened undocumented legacy codebases, remediating critical security vulnerabilities and refactoring for scalability.",
    ],
  },
];

export const education = {
  degree: "B.Sc. Computer Science",
  school: "University of Cape Coast",
};

interface Projects {
  slug: string;
  title: string;
  description: string;
  imageSrc: string;
  gallery: string[];
  content: string;
  techStack: string[];
  links: {
    preview?: string;
    download?: string;
    github?: string;
    demo?: string;
  };
  highlight: string;
}
export const mobileProjects: Projects[] = [
  {
    slug: "hunukasa",
    title: "Hunukasa",
    description:
      "A free, open-source Asante Twi course for the diaspora — lessons adapted from the verifiable 1963 FSI curriculum with native audio, offline-first, no ads and no account needed.",
    imageSrc: "/images/hunukasa.png",
    gallery: [
      "/images/hunukasa-learn-path.png",
      "/images/hunukasa-dialogue.png",
      "/images/hunukasa-exercise.png",
      "/images/hunukasa-feedback.png",
      "/images/hunukasa-correct.png",
    ],
    content:
      "## Overview\nHunukasa is a free, open-source Asante Twi course built for the diaspora. Every lesson is adapted from the verifiable 1963 FSI Twi curriculum (public domain), so learners study authentic material with native audio — no invented phrases, no guesswork.\n\n## Features\n- Audio-first lessons: hear it, read it, then practice with tone-pair exercises\n- Staged learning path with checkpoints across a 150-lesson curriculum (Sounds of Twi, First Words, and more)\n- Practice mode with XP and hearts to keep daily study motivating\n- Offline-first design that works through unreliable connectivity\n- No ads and no account needed — open the app and start learning\n\n## Technical Details\nBuilt as a unified React Native + Expo codebase with Expo Router, targeting iOS, Android, and Web in TypeScript. The marketing site and web experience are powered by Next.js. Course content is structured around the original FSI units with dialogue comprehension, tone discrimination exercises, and spaced practice.",
    techStack: ["React Native", "Expo", "Expo Router", "TypeScript", "Next.js"],
    links: {
      github: "https://github.com/adu-yeboah/hunukasa",
      demo: "https://hunukasa.vercel.app",
    },
    highlight: "Education",
  },
  {
    slug: "quick-scan",
    title: "Quick Scan",
    description: "A QR code scanning and generation app for everyday use.",
    imageSrc: "/images/quickscan.png",
    gallery: ["/images/quickscan.png"],
    content:
      "## Overview\nQuick Scan is a versatile utility application designed to make scanning and generating QR codes fast and effortless. Built with React Native and Expo, it leverages the device's camera to instantly decode various QR types.\n\n## Features\n- Fast and accurate scanning\n- Create custom QR codes\n- History tracking of scanned codes",
    techStack: ["React Native", "Expo", "Camera API"],
    links: {
      preview: "/images/quickscan.png",
      download:
        "https://play.google.com/store/apps/details?id=com.aduyeboah.quickscan",
    },
    highlight: "Utility",
  },
  {
    slug: "signease",
    title: "SignEase",
    description:
      "An educational app to learn Ghanaian Sign Language with videos, quizzes, and progress tracking.",
    imageSrc: "/images/signease.jpg",
    gallery: ["/images/signease.jpg"],
    content:
      "## Overview\nSignEase bridges the communication gap by providing an intuitive platform to learn Ghanaian Sign Language (GSL). It features a structured curriculum with interactive video lessons.\n\n## Features\n- Video-based learning modules\n- Interactive quizzes\n- Progress tracking",
    techStack: ["React Native", "Expo", "Global State"],
    links: {
      preview: "/images/signease.jpg",
    },
    highlight: "Education",
  },
  {
    slug: "InStuddy",
    title: "InStuddy",
    description:
      "AI-powered learning companion — cross-platform mobile app on a unified Expo codebase.",
    imageSrc: "/images/instuddy.png",
    gallery: ["/images/instuddy.png"],
    content:
      "## Overview\nInStuddy helps students organize study materials, manage coursework, and track their learning progress. The mobile app ships from a unified Expo codebase to iOS, Android, and Web with Expo Router.\n\n## Key Features\n- Google OAuth onboarding with secure JWT session handling and token persistence\n- Real-time status monitoring and offline-first capabilities across a 40+ component architecture\n- Authentication workflows validated with Jest and React Native Testing Library",
    techStack: ["React Native", "Expo", "Expo Router", "TypeScript"],
    links: {
      demo: "https://www.instuddy.com/",
    },
    highlight: "Education",
  },
  {
    slug: "notora",
    title: "Notora",
    description:
      "A note-taking app with folder management, audio recording, and transcription features.",
    imageSrc: "/images/notora.jpg",
    gallery: ["/images/notora.jpg"],
    content:
      "## Overview\nNotora is a powerful productivity tool tailored for users who need structured note-taking. It goes beyond simple text notes by incorporating audio recordings and transcription features.\n\n## Features\n- Advanced folder management\n- In-app audio recording\n- Text transcription",
    techStack: ["React Native", "Expo", "SQLite"],
    links: {
      preview: "/images/notora.jpg",
      download:
        "https://play.google.com/store/apps/details?id=com.aduyeboah.notora",
    },
    highlight: "Productivity",
  },
];

export const webProjects: Projects[] = [
  {
    slug: "InStuddy",
    title: "InStuddy",
    description:
      "AI-powered learning companion that helps students organize coursework and track learning progress.",
    imageSrc: "/images/instuddy.png",
    gallery: ["/images/instuddy.png"],
    content:
      "## Overview\nInStuddy is an AI-powered learning companion that helps students organize study materials, manage coursework, and track their learning progress.\n\n## Key Features\n- AI-assisted study tools powered by the Google Gemini API, with streamed responses and rate-limit/error handling for production reliability\n- Google OAuth 2.0 sign-in with JWT sessions and automatic token refresh across protected endpoints\n- Real-time progress tracking with a modular React component architecture\n\n## Technical Details\nBuilt with Next.js (SSR) and Node.js, backed by a robust PostgreSQL schema for users and learning progress. Authentication suites and critical workflows are validated with Jest and React Testing Library.",
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Google OAuth", "Gemini API"],
    links: {
      demo: "https://www.instuddy.com/",
    },
    highlight: "Featured",
  },
  {
    slug: "react-flash-message",
    title: "React Flash Message",
    description:
      "An open-source, customizable React flash notification library with theming, animations, queueing, and a built-in canvas confetti engine.",
    imageSrc: "/images/flashmessage.png",
    gallery: [],
    content:
      "## Overview\nA lightweight, TypeScript-first React notification library published on npm (`flashmessage-js`). Built for developer experience, accessibility, and clean API ergonomics, with full Next.js App Router support.\n\n## Features\n- **Canvas Confetti Engine** — Built-in HTML5 Canvas burst system for `celebration` messages and on-demand triggers, supporting paper shapes, custom emojis, physics tuning, and custom particle renderers\n- **Theming & Visual Variants** — Custom themes with `solid`, `outline`, and `subtle` variants, per-message `className` hooks, and custom icons with a spring pop-in animation\n- **Animations & Positioning** — Five transition presets (`slide`, `fade`, `scale`, `bounce`, `flip`), six viewport positions, and a synchronized countdown progress bar\n- **Smart Queueing & Timers** — `stack`, `replace`, and `queue` modes with exact hover/focus pause-and-resume timers, persistent messages (`duration: 0`), and click protection for interactive elements\n- **Accessibility First** — Context-aware ARIA roles (`alert`/`status`, `assertive`/`polite`), Escape-to-dismiss keyboard support, and `prefers-reduced-motion` handling\n\n## Technical Details\nBuilt with React and TypeScript and bundled with `tsdown` for dual ESM/CJS output with full type declarations. Backed by an automated Vitest and React Testing Library test suite with GitHub Actions CI/CD workflows.",
    techStack: ["React", "TypeScript", "Canvas API", "Vitest", "npm"],
    links: {
      github: "https://github.com/adu-yeboah/flash-message",
      demo: "https://flashmessage-docs.vercel.app/",
    },
    highlight: "Open Source",
  },
  {
    slug: "invoice-pay",
    title: "Invoice Pay",
    description:
      "An application to help creatives and freelancers manage their invoicing.",
    imageSrc: "/images/invoicepay.png",
    gallery: ["/images/invoicepay.png"],
    content:
      "## Overview\nInvoice Pay simplifies the billing process for freelancers and creatives. It allows users to generate professional invoices, track payments, and integrate directly with payment gateways like PayStack.\n\n## Technical Details\nBuilt with Next.js for a blazing fast frontend and Laravel for a robust backend, connected to a MySQL database.",
    techStack: ["Next.js", "Laravel", "PayStack", "MySQL"],
    links: {
      demo: "https://invoicepay.vercel.app/",
      github: "https://github.com/adu-yeboah/invoicepay",
    },
    highlight: "Fintech",
  },
  {
    slug: "flick-time",
    title: "Flick Time",
    description:
      "A movie discovery app with advanced filtering and API integration.",
    imageSrc: "/images/flicktime.png",
    gallery: [
      "/images/flicktime1.png",
      "/images/flicktime2.png",
      "/images/flicktime3.png",
    ],
    content:
      "## Overview\nFlick Time is your go-to app for discovering movies and TV shows. It integrates with the TMDB API to fetch the latest data, ratings, and trailers.\n\n## Features\n- Advanced search and filtering\n- Detailed movie information\n- Responsive grid layout",
    techStack: ["React", "SCSS", "TMDB API"],
    links: {
      github: "https://github.com/adu-yeboah/FlickTime_web",
      demo: "https://flick-time.vercel.app/",
    },
    highlight: "Entertainment",
  },
  {
    slug: "wisconstructures",
    title: "Wisconstructures",
    description:
      "A responsive real estate platform with a heavy-duty admin dashboard.",
    imageSrc: "/images/estate.png",
    gallery: ["/images/estate.png"],
    content:
      "## Overview\nWisconstructures serves as a comprehensive real estate platform. It features property listings with advanced filtering and a powerful admin dashboard for managing properties, agents, and user inquiries.\n\n## Technical Details\nThe frontend is powered by Next.js and Redux for state management, interacting with a Node.js backend.",
    techStack: ["Next.js", "Node.js", "Redux"],
    links: {
      demo: "https://winconstructures.vercel.app/",
      github: "https://github.com/adu-yeboah/Winconstructures",
    },
    highlight: "Real Estate",
  },
  {
    slug: "istem-academy",
    title: "Istem Academy",
    description:
      "A school Platform for managemnt and announcement of school activities",
    imageSrc: "/images/school.png",
    gallery: ["/images/school.png"],
    content:
      "## Overview\nIstem Academy is an educational management platform. It facilitates communication between school administration, teachers, and students regarding activities and announcements.\n\n## Technical Details\nBuilt with the TALL stack (or similar Laravel + React/Inertia stack), providing a seamless SPA experience.",
    techStack: ["React.js", "Laravel", "Inertia.js"],
    links: {
      demo: "https://www.isteamacademi.com/",
    },
    highlight: "Real-time",
  },
  {
    slug: "luxury-afthonia",
    title: "Luxury Afthonia",
    description:
      "A high-end creative project showcasing premium animations and modern design.",
    imageSrc: "/images/luxury_afthonia.JPG",
    gallery: ["/images/luxury_afthonia.JPG"],
    content:
      "## Overview\nLuxury Afthonia is an experimental creative project focused on delivering a high-end visual experience. It relies heavily on complex animations and micro-interactions.\n\n## Technical Details\nGSAP (GreenSock Animation Platform) and Canvas are utilized to achieve smooth, performant animations.",
    techStack: ["JavaScript", "Canvas", "GSAP"],
    links: {
      demo: "http://www.luxuryafthonia.com/",
    },
    highlight: "Creative",
  },
];

// Curated order shown on the home page; every project keeps its /projects/[slug] page.
const allProjects = [...webProjects, ...mobileProjects];
const featuredSlugs = ["hunukasa", "InStuddy", "invoice-pay", "react-flash-message", "quick-scan", "flick-time"];
export const featuredProjects = featuredSlugs
  .map((slug) => allProjects.find((p) => p.slug === slug))
  .filter((p): p is Projects => Boolean(p));
export const otherProjects = allProjects.filter((p) => !featuredSlugs.includes(p.slug));

export const contactInfo = [
  {
    type: "Email",
    value: "aduyeboah001@gmail.com",
    href: "mailto:aduyeboah001@gmail.com",
    icon: Mail,
  },
  {
    type: "Phone",
    value: "+233 50 927 2549",
    href: "tel:+233509272549",
    icon: Phone,
  },
  {
    type: "GitHub",
    value: "github.com/adu-yeboah",
    href: "https://github.com/adu-yeboah/",
    icon: Github,
  },
  {
    type: "LinkedIn",
    value: "linkedin.com/in/adu-yeboah",
    href: "https://linkedin.com/in/adu-yeboah",
    icon: Linkedin,
  },
  {
    type: "Location",
    value: "Accra, Ghana",
    href: "https://www.google.com/maps/place/Accra,+Ghana",
    icon: MapPin,
  },
];
