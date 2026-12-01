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
    lines: [
      'A modern disk-space analyzer for Windows, built because the classics still',
      'look like 2005. Reads the NTFS Master File Table directly for scans in seconds,',
      'with treemap, sunburst and list views, scan history, duplicates and cleanup.',
    ],
    stack: ['tauri', 'rust', 'react', 'typescript', 'tailwindcss'],
    alt:
      'Space Analyzer: modern Windows disk space tool with fast NTFS MFT scanning, treemap, sunburst, scan history, duplicates and cleanup. Stack: Tauri, Rust, React, TypeScript, Tailwind.',
  },
  {
    id: 'regenbogenbande',
    name: 'Regenbogenbande',
    href: 'https://github.com/AlexJaLolEyy/Regenbogenbande',
    status: 'In development',
    lines: [
      'A private media archive for my friend group, so clips stop disappearing with',
      'reset phones. Videos, screenshots and quotes each get their own layout, with',
      'in-browser editing on upload, compression, stats and a public-only guest view.',
    ],
    stack: ['nextdotjs', 'react', 'typescript', 'docker', 'kubernetes'],
    alt:
      'Regenbogenbande: friend-group media archive for clips, screenshots and quotes with upload editing, compression, stats and public guest view. Stack: Next.js, React, TypeScript, Docker, Kubernetes.',
  },
];

export const GAME = {
  label: 'COMING SOON',
  title: 'Untitled cozy incremental game',
  line: 'A calm, hand-crafted idle game about slowly growing something of your own.',
  mono: 'Unity 6 · C#',
  alt:
    'Coming soon: untitled cozy incremental game in Unity 6 and C#, a calm hand-crafted idle experience.',
};

export const ABOUT = {
  lines: [
    'I design in Figma and ship in Next.js. I care about the details people feel',
    'but rarely notice: spacing, motion, load time. Currently building products at',
    'work and two of my own on the side.',
  ],
  footer: 'Formula 1 · Ferrari  ·  League esports · T1  ·  Next stop: Japan',
  alt:
    'About Alexander Benski: designs in Figma, ships in Next.js, focuses on spacing, motion and performance. Building at work and on side projects. Interests: Formula 1, Ferrari, T1 esports, Japan.',
};

export const HEADER = {
  label: "HEY, I'M",
  name: 'Alexander Benski',
  role: 'Frontend Engineer · UI/UX Designer',
  status: 'Employed · open to the right opportunity',
  location: 'Nuremberg, Germany',
  langs: 'EN / DE',
  alt: (age) =>
    `Alexander Benski, Frontend Engineer and UI/UX Designer in Nuremberg, Germany. Employed, open to the right opportunity. ${age} years old, English and German.`,
};

export const STACK_ROWS = [
  {
    label: 'DAILY',
    tier: 'daily',
    items: [
      { id: 'typescript', name: 'TypeScript' },
      { id: 'react', name: 'React' },
      { id: 'nextdotjs', name: 'Next.js' },
      { id: 'tailwindcss', name: 'Tailwind CSS' },
      { id: 'figma', name: 'Figma' },
    ],
  },
  {
    label: 'BACKEND & SYSTEMS',
    tier: 'default',
    items: [
      { id: 'nextdotjs', name: 'Next.js API' },
      { id: 'rust', name: 'Rust' },
      { id: 'tauri', name: 'Tauri' },
      { id: 'supabase', name: 'Supabase' },
      { id: 'nodedotjs', name: 'Node.js' },
    ],
  },
  {
    label: 'INFRA & TOOLING',
    tier: 'default',
    items: [
      { id: 'amazonaws', name: 'AWS' },
      { id: 'docker', name: 'Docker' },
      { id: 'kubernetes', name: 'Kubernetes' },
      { id: 'vercel', name: 'Vercel' },
      { id: 'jest', name: 'Jest' },
      { id: 'git', name: 'Git' },
    ],
  },
  {
    label: 'EXPLORING',
    tier: 'default',
    items: [
      { id: 'unity', name: 'Unity' },
      { id: 'csharp', name: 'C#' },
    ],
  },
  {
    label: 'BACKGROUND',
    tier: 'muted',
    caption: 'from my apprenticeship',
    items: [
      { id: 'angular', name: 'Angular' },
      { id: 'openjdk', name: 'Java' },
      { id: 'spring', name: 'Spring' },
    ],
  },
];

export const README_INTRO =
  'Frontend Engineer in Nuremberg, Germany · Next.js, React, TypeScript, Tailwind CSS · UI/UX design in Figma';