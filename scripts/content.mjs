export const BIRTH = { year: 2004, month: 1, day: 4 };
export const TIMEZONE = 'Europe/Berlin';

export const CONNECT = {
  email: { label: 'Email', href: 'mailto:alexanderbenski@gmail.com', handle: 'alexanderbenski@gmail.com' },
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/alexander-benski',
    handle: 'Alexander Benski',
  },
  discord: { label: 'Discord', href: null, handle: 'alexjaloleyy' },
  portfolio: { label: 'Portfolio', href: null, handle: 'Coming soon' },
};

export const PROJECTS = [
  {
    id: 'space-analyzer',
    name: 'Space Analyzer',
    href: 'https://github.com/AlexJaLolEyy/space-analyzer',
    status: 'v2 in progress',
    monogram: 'SA',
    description:
      'A modern disk-space analyzer for Windows. Reads the NTFS Master File Table directly for scans in seconds, with treemap, sunburst, scan history and duplicate cleanup.',
    stack: ['tauri', 'rust', 'react', 'typescript', 'tailwindcss'],
    alt:
      'Space Analyzer: modern Windows disk space tool with fast NTFS MFT scanning, treemap, sunburst, scan history, duplicates and cleanup. Stack: Tauri, Rust, React, TypeScript, Tailwind.',
  },
  {
    id: 'regenbogenbande',
    name: 'Regenbogenbande',
    href: 'https://github.com/AlexJaLolEyy/Regenbogenbande',
    status: 'In development',
    monogram: 'RB',
    description:
      'A private media archive for my friend group. Clips, screenshots and quotes each get their own layout, with in-browser editing, compression and a public guest view.',
    stack: ['nextdotjs', 'react', 'typescript', 'docker', 'kubernetes'],
    alt:
      'Regenbogenbande: friend-group media archive for clips, screenshots and quotes with upload editing, compression and public guest view. Stack: Next.js, React, TypeScript, Docker, Kubernetes.',
  },
];

export const GAME = {
  label: 'COMING SOON',
  title: 'Cozy incremental',
  line: 'A calm, hand-crafted idle game about slowly growing something of your own.',
  stack: ['unity', 'csharp'],
  alt:
    'Coming soon: untitled cozy incremental game in Unity and C#, a calm hand-crafted idle experience.',
};

export const ABOUT = {
  body:
    'I take features from Figma mockup to production React code, so nothing gets lost between design and build. I care about the small things that make a product feel finished: spacing, motion and load times.',
  interests: [
    { mark: 'ferrari', title: 'Scuderia Ferrari', sub: 'Race weekends · LH #44' },
    { mark: 't1', title: 'T1 · LoL', sub: 'Esports when time allows' },
  ],
  alt:
    'About Alexander Benski: designs in Figma, builds in Next.js. Off the clock: Scuderia Ferrari, T1 esports.',
};

export const STACK_ROWS = [
  {
    label: 'Frontend & Design',
    items: [
      { id: 'typescript', name: 'TypeScript' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'react', name: 'React' },
      { id: 'nextdotjs', name: 'Next.js' },
      { id: 'tailwindcss', name: 'Tailwind CSS' },
      { id: 'vite', name: 'Vite' },
      { id: 'angular', name: 'Angular' },
      { id: 'figma', name: 'Figma' },
    ],
  },
  {
    label: 'Backend & Data',
    items: [
      { id: 'nodedotjs', name: 'Node.js' },
      { id: 'supabase', name: 'Supabase' },
      { id: 'rust', name: 'Rust' },
      { id: 'tauri', name: 'Tauri' },
      { id: 'openjdk', name: 'Java' },
      { id: 'spring', name: 'Spring' },
      { id: 'prisma', name: 'Prisma' },
    ],
  },
  {
    label: 'Infra & Tooling',
    items: [
      { id: 'vercel', name: 'Vercel' },
      { id: 'amazonaws', name: 'AWS' },
      { id: 'docker', name: 'Docker' },
      { id: 'kubernetes', name: 'Kubernetes' },
      { id: 'git', name: 'Git' },
      { id: 'jest', name: 'Jest' },
    ],
  },
  {
    label: 'Exploring',
    items: [
      { id: 'unity', name: 'Unity' },
      { id: 'csharp', name: 'C#' },
    ],
  },
];

const stackName = (id, fallback) =>
  STACK_ROWS.flatMap((r) => r.items).find((i) => i.id === id)?.name ?? fallback;

export const HEADER = {
  label: "HEY, I'M",
  name: 'Alexander Benski',
  role: 'Frontend Engineer · UI/UX Designer',
  tagline: 'Designing in Figma, shipping in Next.js.',
  status: 'Currently building · always up for a chat',
  location: 'Nuremberg, Germany',
  langs: [
    { flag: 'de', label: 'German' },
    { flag: 'gb', label: 'English' },
  ],
  core: [
    { id: 'nextdotjs', name: stackName('nextdotjs', 'Next.js') },
    { id: 'typescript', name: stackName('typescript', 'TypeScript') },
    { id: 'react', name: stackName('react', 'React') },
    { id: 'figma', name: stackName('figma', 'Figma') },
    { id: 'supabase', name: stackName('supabase', 'Supabase') },
    { id: 'vercel', name: stackName('vercel', 'Vercel') },
  ],
  alt: (age, views) =>
    `Alexander Benski, Frontend Engineer and UI/UX Designer in Nuremberg, Germany. Designing in Figma, shipping in Next.js. ${age} years old, German and English.${views != null ? ` ${views} profile views.` : ''}`,
};
