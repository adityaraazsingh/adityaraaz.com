/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH — edit this file to update site content.
 *  Merged from Resume_adi19Aug.pdf + Resume_medianet.pdf (resume wins on
 *  conflicts; spec's GitHub/LeetCode data fills gaps).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'Aditya Raj Singh',
  title: 'Full Stack Developer',
  tagline:
    'Java · Spring Boot · Angular · Next.js — 1+ year of remote, production-level experience building enterprise web applications end to end.',
  description:
    'Aditya Raj Singh — Full Stack Developer (Java / Spring Boot, Angular, Next.js) with 1+ year of remote, production-level experience. GATE-qualified (CS, 2025), currently pursuing M.Tech at NIT Silchar.',
  url: 'https://adityaraazsingh.github.io/adityaraaz.com/', // keep in sync with astro.config.mjs
  location: 'Silchar, India',
  resumeDriveViewer: 'https://drive.google.com/file/d/1S6R6Le2VLh7MRWns-vqjC-wPv0qA9xel/view?usp=sharing',
  resumeDriveDownload: 'https://drive.google.com/uc?export=download&id=1S6R6Le2VLh7MRWns-vqjC-wPv0qA9xel',
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/adityaraazsingh', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aditya-raj-singh-46b773249/', icon: 'linkedin' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/AdityaRajSingh00721/', icon: 'code' },
  { label: 'Email', href: 'mailto:adityarajsingh00721@gmail.com', icon: 'mail' },
];

export const about = {
  paragraphs: [
    'I’m a full stack developer with 1+ year of remote, production-level experience building enterprise web applications end to end — REST APIs, auth, Angular frontends, and frontend–backend integration across multiple feature releases.',
    'I’m GATE-qualified (Computer Science, 2025) and currently pursuing my M.Tech in Communication and Signal Processing at NIT Silchar (2025–2027). Outside coursework, I build and ship my own products — from a multi-tenant SaaS task manager to AI-powered tooling — and practice consistently on LeetCode.',
  ],
  aiToolsNote:
    'I also work with AI coding agents (Claude, Cursor, ChatGPT, GitHub Copilot) across the SDLC — planning, coding, debugging and documentation — while independently validating output and owning code quality.',
};

export const experience = [
  {
    company: 'Minemind Technologies',
    role: 'Full Stack Developer Intern',
    location: 'Remote, India',
    start: 'Feb 2025',
    end: 'April 2026',
    current: true,
    bullets: [
      'Designed and developed REST APIs and authentication mechanisms using Java Spring Boot, powering core modules of a production enterprise application.',
      'Built and enhanced scalable Angular frontends, improving UI responsiveness and maintainability across multiple feature releases.',
      'Implemented end-to-end features spanning frontend–backend integration, ensuring secure and reliable data flow across services.',
      'Independently owned and delivered complex features in a fully remote setup, collaborating asynchronously with minimal supervision.',
      'Used AI coding assistants to accelerate debugging, testing and documentation, while independently validating correctness and maintaining production code quality.',
      'Contributed to system design discussions, debugging, and production deployments of enterprise-grade web applications.',
    ],
  },
];

/** Education rendered as two side-by-side cards (spec §4.5). */
export const education = [
  {
    degree: 'M.Tech in Communication and Signal Processing',
    school: 'National Institute of Technology (NIT), Silchar, Assam',
    period: '2025 – 2027',
    note: 'Pursuing',
  },
  {
    degree: 'B.Tech in Computer Science Engineering',
    school: 'Govt. Engineering College, Rewa, Madhya Pradesh (RGPV)',
    period: '2021 – 2025',
    note: 'CGPA: 7.17',
  },
];

export const skills = {
  languages: ['Java', 'JavaScript', 'HTML', 'CSS'],
  frameworks: ['Spring Boot', 'Angular', 'Next.js', 'Tailwind CSS'],
  databases: ['MongoDB', 'PostgreSQL', 'Redis'],
  tools: ['GitHub', 'Docker', 'RabbitMQ', 'Vercel'],
  aiTools: ['Claude', 'Cursor', 'ChatGPT', 'GitHub Copilot'],
};

/** Renders as a monospace timeline strip (spec §4.8). */
export const milestones = [
  { year: '2021', text: 'Started B.Tech in Computer Science, GEC Rewa (RGPV)' },
  { year: 'Feb 2025', text: 'Joined Minemind Technologies as Full Stack Developer Intern' },
  { year: '2025', text: 'Qualified GATE 2025 (CS) — Score 427' },
  { year: '2025', text: 'Started M.Tech at NIT Silchar' },
  { year: '2026', text: 'Completing 1+ year of remote, production-level full stack experience' },
  { year: '2027', text: 'M.Tech, NIT Silchar — graduating' },
];

export const leetcode = {
  username: 'AdityaRajSingh00721',
  profileUrl: 'https://leetcode.com/u/AdityaRajSingh00721/',
};

export const github = {
  username: 'adityaraazsingh',
  profileUrl: 'https://github.com/adityaraazsingh',
  calendarImg: 'https://ghchart.rshah.org/22c55e/adityaraazsingh',
};
