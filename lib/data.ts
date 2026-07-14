export const PERSONAL = {
  name: 'Deodatus Bijengsi',
  displayName: 'Bichesq',
  title: 'Full Stack Developer & Technical Educator / EdTech Engineer',
  location: 'Tiko, Cameroon',
  bio: 'I am a full stack developer and technical educator focused on building practical digital products for learning, publishing, and business automation. I design and develop modern web platforms with tools like Next.js, TypeScript, Node.js, and AI-assisted workflows, with a strong interest in EdTech and African-centred technology solutions. I also enjoy teaching, documenting systems clearly, and turning complex ideas into usable products.',
  tags: ['EdTech', 'Full Stack', 'Technical Educator', 'Africa Tech', 'LLM Engineering', 'Open Source'],
  email: 'bichesq@gmail.com',
  github: 'https://github.com/bichesq',
  linkedin: 'https://www.linkedin.com/in/deodatus-bijengsi',
  avatar: '/Bichesq profile.jpg',
}

export interface Project {
  icon: string
  name: string
  desc: string
  stack: string
  live: string
  gh: string
}

export const PROJECTS: Project[] = [
  {
    icon: '☁️',
    name: 'Cloud Heroes Africa LMS',
    desc: 'A multi-portal learning ecosystem for students, volunteers, admins, donors, and instructors, built to support cloud education delivery.',
    stack: 'Next.js · TypeScript · Tailwind CSS · Payload CMS · PostgreSQL · AWS',
    live: '',
    gh: '',
  },
  {
    icon: '📚',
    name: 'Tina Education',
    desc: 'Academic publishing and content platform for managing manuscripts, publications, reviews, and protected digital access workflows.',
    stack: 'Next.js · TypeScript · PostgreSQL · Prisma · Vercel',
    live: 'https://tinaeducation.org',
    gh: '',
  },
  {
    icon: '🎓',
    name: 'KiddyKode',
    desc: 'Pan-African EdTech website supporting digital education for children and creative technology learning.',
    stack: 'Next.js · TypeScript',
    live: 'https://kiddykode.com',
    gh: '',
  },
]

export interface Skill {
  name: string
  pct: number
  color: string
}

export const LANGS: Skill[] = [
  { name: 'HTML5', pct: 92, color: '#f97316' },
  { name: 'TypeScript', pct: 90, color: '#3b82f6' },
  { name: 'JavaScript', pct: 88, color: '#eab308' },
  { name: 'CSS3', pct: 85, color: '#8b5cf6' },
  { name: 'Python', pct: 80, color: '#10b981' },
]

export const TOOLS: Skill[] = [
  { name: 'Next.js', pct: 92, color: '#e5e7eb' },
  { name: 'Tailwind CSS', pct: 90, color: '#06b6d4' },
  { name: 'React', pct: 88, color: '#38bdf8' },
  { name: 'Node.js', pct: 85, color: '#4ade80' },
  { name: 'LLM Engineering', pct: 82, color: '#a78bfa' },
  { name: 'Payload CMS', pct: 80, color: '#f59e0b' },
  { name: 'WordPress', pct: 78, color: '#60a5fa' },
  { name: 'Prisma', pct: 78, color: '#e879f9' },
  { name: 'AWS', pct: 75, color: '#fb923c' },
  { name: 'PostgreSQL', pct: 76, color: '#818cf8' },
  { name: 'GitHub Actions', pct: 74, color: '#34d399' },
  { name: 'WooCommerce', pct: 72, color: '#a3e635' },
  { name: 'Docker', pct: 72, color: '#67e8f9' },
  { name: 'Terraform', pct: 68, color: '#c084fc' },
]

export interface Experience {
  role: string
  org: string
  dates: string
  desc: string
  current: boolean
}

export const EXPERIENCE: Experience[] = [
  {
    role: 'Curriculum Director / Lead Instructor',
    org: 'KiddyKode Technologies',
    dates: 'Mar 2026 – Present',
    desc: "Lead technical curriculum design and instruction for youth-focused digital education while contributing to the organisation's web presence and EdTech direction.",
    current: true,
  },
  {
    role: 'Full Stack Developer',
    org: 'Sparx Inc',
    dates: 'Nov 2025 – Present',
    desc: 'Full-stack product development, platform implementation, and technical problem-solving across web-based systems and internal solutions.',
    current: true,
  },
  {
    role: 'Volunteer — Platform Engineer',
    org: 'Cloud Heroes Africa',
    dates: '2022 – Present',
    desc: 'Built and supported platform work for a cloud education initiative, including student portal development, project documentation, and course structuring support.',
    current: true,
  },
  {
    role: 'IT Operations Manager',
    org: 'Nael Informatique',
    dates: 'Jun 2011 – Feb 2012',
    desc: 'Managed computer maintenance, networking, cyber café operations, troubleshooting, and technical support for clients and retail systems.',
    current: false,
  },
]

export interface Education {
  degree: string
  institution: string
  years: string
  current: boolean
}

export const EDUCATION: Education[] = [
  { degree: 'Bachelor of Philosophy', institution: 'Pontifical Urbaniana University', years: '2004 – 2008', current: false },
  { degree: 'Masters in Computer Applications', institution: 'Punjab Technical University', years: '2023 – 2025', current: false },
  { degree: 'LLM Engineering — Certificate', institution: 'Udemy', years: '2026', current: false },
  { degree: 'Full Stack Development — Certificate', institution: 'Devtown', years: '2025', current: false },
  { degree: 'Mechatronics — Diploma', institution: 'Alison.com', years: '2026', current: false },
  { degree: 'Cloud Computing (AWS SA / DevOps)', institution: 'Cloud Heroes Africa', years: '2022', current: false },
  { degree: 'Computer Maintenance & Networking — Diploma', institution: 'CITEC Yaoundé', years: '2009 – 2010', current: false },
  { degree: 'Computer Data Processing — Diploma', institution: "Paul's Computer Institute, Bamenda", years: '2002 – 2003', current: false },
]
