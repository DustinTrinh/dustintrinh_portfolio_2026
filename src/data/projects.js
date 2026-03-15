import certiquizzler from '@/images/logos/certiquizzler.svg'
import wehearyou from '@/images/logos/wehearyou.svg'
import beprotective from '@/images/logos/beprotective.svg'
import iosapps from '@/images/logos/iosapps.svg'
import payease from '@/images/logos/payease.svg'
import portfolioproject from '@/images/logos/portfolioproject.svg'

const projects = [
  {
    id: 'certiquizzler',
    name: 'CertiQuizzler',
    tagline: 'iOS certification practice app (published Jan 2024).',
    description:
      'An iOS app for practicing professional certification exams with offline-first quiz downloads and a feedback loop for continuous content improvement.',
    link: {
      href: 'https://apps.apple.com/us/app/certiquizzler/id6474941884',
      label: 'App Store',
    },
    // Placeholder logo until you add a real one
    logo: certiquizzler,
    stack: ['Swift', 'SwiftUI 5', 'Core Data', 'Firebase'],
    details: {
      why: 'I wanted to ship a real, scalable study product and prove I can design an architecture that supports both online and offline learning.',
      functionality: [
        'Practice quizzes across multiple certification domains (IT, HR, Project Management)',
        'Download quizzes for offline practice using Core Data for local storage',
        'Feedback system to iteratively improve content quality over time',
      ],
      highlights: [
        'Designed and implemented a robust, scalable app architecture',
        'Optimized data management to support offline access and smoother UX',
      ],
    },
  },
  {
    id: 'portfolio-2026',
    name: 'Portfolio Website',
    tagline: 'This site, built for speed and clarity.',
    description:
      'A modern portfolio built with React and Next.js, designed to be fast, readable, and easy to expand as new projects ship.',
    link: { href: 'https://dustintrinh.com', label: 'dustintrinh.com' },
    logo: portfolioproject,
    stack: ['React', 'Next.js', 'Tailwind CSS'],
    details: {
      why: 'I wanted a portfolio that feels like a product: consistent UI patterns, clean code, and a structure that’s easy to evolve over time.',
      functionality: [
        'Reusable card + accordion pattern for project storytelling',
        'Responsive, accessible layout with a consistent typography and spacing system',
        'A maintainable structure for adding new projects quickly',
      ],
      highlights: [
        'Built to be iteration-friendly so content updates are low friction',
        'Focused on recruiter-friendly scanning and clear information hierarchy',
      ],
    },
  },
  {
    id: 'bprotective',
    name: 'BProtective',
    tagline: 'Security application (Bachelor Capstone, 2020 to 2021).',
    description:
      'A multi-surface security application with a web portal for admins and authorities, and an iOS app for users and authorities to respond to emergencies.',
    link: {
      href: 'https://github.com/DustinTrinh/BProtective',
      label: 'GitHub repo',
    },
    logo: beprotective,
    stack: ['Swift', 'Firebase', 'Flask', 'HTML/CSS/JS'],
    details: {
      why: 'I wanted to build an end-to-end product across web and iOS, with real roles, permissions, and data flows.',
      functionality: [
        'Admin portal to manage authorities and ban users',
        'Zone analysis and reporting for safe and unsafe areas',
        'iOS app where users can set Safe, Unsafe, or Emergency status and notify nearby people and relatives',
        'Authority workflow to review emergencies and navigate toward signals',
      ],
      highlights: [
        'Built both web and iOS components connected via Firebase',
        'Implemented role-based workflows for admins, authorities, and normal users',
      ],
    },
  },
  {
    id: 'payease',
    name: 'Pay@Ease',
    tagline: 'COVID-19 Business Hackathon project (Jul 2020).',
    description:
      'A contactless payment concept supporting multiple platforms (Web and iOS) with QR-code bill generation for fast customer checkout.',
    link: {
      href: 'https://github.com/DustinTrinh/COVID_Hackathon',
      label: 'GitHub',
    },
    logo: payease,
    stack: ['Python', 'Flask', 'REST APIs', 'Bootstrap'],
    details: {
      why: 'Built during a hackathon to solve real-world constraints around contactless payments and speed of execution.',
      functionality: [
        'Generate bills (company, amount, date) encoded as QR codes',
        'Customer scans QR code to pay quickly',
        'Multi-platform implementation across web and iOS',
      ],
      highlights: [
        'Demonstrated rapid prototyping and integration under time constraints',
        'Designed flows to minimize friction for both businesses and customers',
      ],
    },
  },
  {
    id: 'wehearyou',
    name: 'WeHearYou',
    tagline: 'Suicide prevention app (Diploma Capstone, 2018).',
    description:
      'A multi-platform crisis support application enabling communication through live chat, voice call, and video call.',
    link: { href: 'https://github.com/DustinTrinh/WeHearYou', label: 'GitHub' },
    logo: wehearyou,
    stack: ['Java', 'JSP/Servlets', 'MySQL', 'HTML/CSS/JS'],
    details: {
      why: 'I wanted to build a meaningful product with multiple communication modes and learn how to structure a multi-platform system.',
      functionality: [
        'Live chat experience for real-time support',
        'Voice call and video call communication options',
        'Backed by a MySQL database with Java server-side implementation',
      ],
      highlights: [
        'Built a multi-platform solution spanning web, Android, and iOS',
        'Practiced designing features around reliability and user needs in sensitive contexts',
      ],
    },
  },
  {
    id: 'ios-personal-projects',
    name: 'iOS Personal Projects',
    tagline:
      'Continuous mini projects to sharpen SwiftUI skills (2020 to present).',
    description:
      'A growing collection of small iOS apps focused on SwiftUI (iOS 16+), Core Data, and Firebase experiments to strengthen fundamentals through repetition.',
    link: {
      href: 'https://github.com/DustinTrinh/iOSDevelopment',
      label: 'GitHub repo',
    },
    logo: iosapps,
    stack: ['Swift', 'SwiftUI', 'Core Data', 'Firebase'],
    details: {
      why: 'I keep a steady pipeline of small builds to learn faster, internalize UI patterns, and explore storage options through hands-on iteration.',
      functionality: [
        'Multiple mini projects targeting SwiftUI and modern iOS patterns',
        'Experiments with persistence (Core Data) and cloud-backed data (Firebase)',
        'Reusable UI components and patterns across projects',
      ],
      highlights: [
        'Built consistency by shipping small apps continuously',
        'Improved SwiftUI fluency by practicing core components repeatedly',
      ],
    },
  },
]

export default projects
