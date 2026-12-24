import agentsDay from '@/images/art/agents-day.webp'
import alert from '@/images/art/alert.webp'
import fish from '@/images/art/card-fish.webp'
import hear from '@/images/art/card-hear.webp'
import pay from '@/images/art/card-pay.webp'
import plate from '@/images/art/card-plate.webp'
import phonesDay from '@/images/art/phones-day.webp'
import screen from '@/images/art/screen.webp'

// The film's colours, one behind each project.
const pink = '#eba997'
const butter = '#f7cf82'
const mint = '#bcc79f'
const sand = '#efd8bd'

const github = 'https://github.com/DustinTrinh'

export const certiquizzler = {
  name: 'CertiQuizzler',
  dates: 'iPhone app, released January 2024',
  summary:
    'Practice quizzes for professional certification exams, on the App Store. I designed, built and released it.',
  points: [
    'Quizzes download to the phone, so it works with or without a connection. Core Data keeps them there, and Firebase holds the shared content.',
    'Marks answers right away and saves every past attempt to review later.',
    'Covers IT, HR, marketing and project management.',
    'People can send feedback from the app, which helps me improve the questions.',
    'The first update added PDF export of the correct answers.',
  ],
  stack: ['Swift', 'SwiftUI', 'Core Data', 'Firebase'],
  link: {
    href: 'https://apps.apple.com/ca/app/certiquizzler/id6474941884',
    label: 'See it on the App Store',
  },
}

export const agents = {
  name: 'My local AI agents',
  dates: '2026',
  summary:
    'One lead agent and two helpers, set up with Hermes. They run on my own computer with a local language model, so my data stays at home.',
  helpers: [
    {
      name: 'The researcher',
      text: 'Reads the tech news and briefs me every morning.',
    },
    {
      name: 'The career coach',
      text: 'Keeps track of my goals and what I should learn next.',
    },
  ],
  stack: ['Hermes', 'Qwen', 'Local language models', 'Prompt Engineering'],
}

export const website = {
  name: 'This website',
  dates: 'First version 2022, rebuilt 2026',
  summary:
    'The film on the homepage is drawn live in your browser in 3D. It isn’t a video.',
  points: [
    'It rests when you scroll away, and stays still if your device asks for less motion.',
  ],
  stack: ['React', 'Next.js', 'three.js', 'Tailwind CSS'],
}

export const bprotective = {
  name: 'BProtective',
  dates: 'Bachelor capstone, team project, 2020 to 2021',
  summary:
    'An emergency alert system: an app for the public and a web portal for authorities.',
  points: [
    'People mark themselves safe, unsafe or in an emergency, and the app alerts relatives and others nearby.',
    'Authorities see open emergencies and get a route to each one.',
  ],
  stack: ['Python', 'Flask', 'Firebase', 'Swift'],
}

// The big cards on the homepage, in order. The Projects page starts with them too.
export const cards = [
  {
    ...certiquizzler,
    line: 'Practice quizzes for professional certification exams, live on the App Store.',
    role: 'I designed, built and released it.',
    color: pink,
    art: phonesDay,
    alt: 'Three CertiQuizzler screens: practice tests by subject, a marked question, and the score with the right answers',
  },
  {
    ...agents,
    line: 'One lead agent and two helpers that brief me on tech news and keep track of my goals.',
    role: 'I set them up with Hermes, and they run on my own computer.',
    color: butter,
    art: agentsDay,
    alt: 'A lead agent connected to two helpers, one with the news and one with a list of goals',
    link: { href: '/courses#ai', label: 'See my AI courses' },
  },
  {
    ...bprotective,
    line: bprotective.summary,
    role: 'Built with a team for my bachelor’s degree.',
    color: mint,
    art: alert,
    alt: 'A phone asking “Are you OK?” beside a map with a route to someone who needs help',
  },
  {
    ...website,
    line: website.summary,
    role: 'My own site, rebuilt in 2026.',
    color: sand,
    art: screen,
    alt: 'This website’s opening film playing on a screen',
  },
]

export const older = [
  {
    name: 'Pay@Ease',
    dates: 'COVID-19 business hackathon, team project, July 2020',
    summary:
      'Contactless payments for businesses. The business makes a bill as a QR code and the customer scans it to pay.',
    points: [
      'Works on web and iPhone. A teammate added the iPhone app.',
      'Manages customers and their bills.',
    ],
    stack: ['Python', 'Flask', 'REST APIs', 'Bootstrap'],
    link: {
      href: `${github}/COVID_Hackathon`,
      label: 'See it on GitHub',
    },
    color: butter,
    art: pay,
    alt: 'A QR code that says “Scan to pay” beside a phone that says “Paid”',
  },
  {
    name: 'Instant License Plate Hunting',
    dates: '2018 to 2020',
    summary:
      'Reads licence plates from camera footage with a plate-reading API, and checks them against a wanted list.',
    points: [
      'Staff add, remove and track vehicles, with locations updated live.',
    ],
    stack: ['Python', 'Flask', 'REST APIs'],
    color: pink,
    art: plate,
    alt: 'A camera pointed at a car’s licence plate, beside a wanted list with one match',
  },
  {
    name: 'Overfishing checker',
    dates: 'Fishackathon, May 2018',
    summary:
      'A desktop program that checks a catch against fishing rules and says whether it is legal to keep.',
    points: [
      'Stores species and regulations in a Postgres database, and saves a PDF report.',
    ],
    stack: ['Python', 'Tkinter', 'PostgreSQL'],
    color: sand,
    art: fish,
    alt: 'A fish on a ruler, in front of a board that says “Legal to keep”',
  },
  {
    name: 'WeHearYou',
    dates: 'Diploma capstone, 2018',
    summary:
      'A suicide prevention service that lets people reach help by live chat, voice call or video call.',
    points: ['Built for privacy: only staff details are stored.'],
    stack: ['Java', 'JSP', 'MySQL', 'JavaScript'],
    color: mint,
    art: hear,
    alt: 'A phone offering live chat, a voice call or a video call, beside a speech bubble with a heart',
  },
]

export const projects = [...cards, ...older]

export const practice = [
  {
    name: 'iPhone apps in SwiftUI',
    dates: '2023',
    link: `${github}/iOS_Applications_Completion`,
  },
  {
    name: 'My first iPhone apps',
    dates: '2020 to 2021',
    link: `${github}/iOSDevelopment`,
  },
  {
    name: 'React food ordering app',
    dates: '2022',
    link: `${github}/React_FoodOrderingApp_-FrontEndOnly-`,
  },
  {
    name: 'React expense tracker',
    dates: '2022',
    link: `${github}/React_ExpenseTrackerApp_-FrontEndOnly-`,
  },
  {
    name: 'Deep learning studies in Python',
    dates: '2019',
    link: `${github}/Deep_Learning`,
  },
  {
    name: 'Data structures and algorithms',
    dates: '2021 to 2022',
    link: `${github}/DataStructureAlgorithm_Study`,
  },
]
