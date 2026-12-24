export const site = {
  url: 'https://www.dustintrinh.com',
  name: 'Dustin Trinh',
  role: 'Senior Software Developer',
  description:
    'Senior software developer in Toronto. I build Python, SQL and Bash data pipelines at CIBC. After work, I study AI and build projects of my own.',
  email: 'dustintrinh98@gmail.com',
  phone: { label: '(416) 825-5239', href: 'tel:+14168255239' },
  github: 'https://github.com/DustinTrinh',
  linkedin: 'https://www.linkedin.com/in/dustin-trinh-263ba5140/',
  resume: '/NguyenTrinh_Resume.pdf',
}

// The two halves of the homepage, and the two doors at the top of it.
export const day = {
  door: 'By day',
  text: 'Python, SQL and Bash data pipelines at CIBC',
  link: 'See my experience',
}
export const night = {
  door: 'By night',
  text: 'Always learning something new. Right now, it’s AI.',
  link: 'See my projects',
  title: 'By night, I keep learning',
  intro:
    'I’ve always been curious, and these days it’s all about AI. After work I study, try new technologies and build projects of my own, so I get a little better every day.',
}

// `page` opens a page of its own. The rest are sections of the homepage.
// Courses has a page too. It opens from Education.
export const sections = [
  { id: 'experience', label: 'Work Experience' },
  { id: 'projects', label: 'Projects', page: true },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const facts = [
  ['Lives in', 'Toronto, Canada'],
  ['Works at', 'CIBC, full time since January 2022'],
  ['Studied', 'Software development at Seneca Polytechnic'],
  ['Certified', 'Microsoft Azure Fundamentals (AZ‑900)'],
  ['Speaks', 'English and Vietnamese'],
  ['Learning now', 'AI agents and how to make them work together'],
]
