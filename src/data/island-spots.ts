export interface ProjectSection {
  title: string;
  paragraphs: string[];
}

export interface ProjectDesign {
  accentColor: string;
  accentName: string;
  palette: string[];
  headerFont: string;
  bodyFont: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  category: string;
  year: string;
  status: string;
  role: string;
  href?: string;
  github?: string;
  image?: string;
  logo?: string;
  brand?: string;
  mark?: string;
  shots?: string[];
  color: string;
  techStack: string[];
  sections: ProjectSection[];
  design?: ProjectDesign;
}

export const PROJECTS: Project[] = [
  {
    slug: 'phake',
    title: 'Phake',
    description:
      'A Chrome extension (Manifest V3) that fills forms with fake identity data instead of your real information. Also ships an encrypted local vault and disposable email inboxes.',
    category: 'Extension',
    year: '2025',
    status: 'Live',
    role: 'Creator',
    href: 'https://phake.pages.dev/',
    github: 'https://github.com/xibhi/Phake',
    color: '#6366f1',
    techStack: ['Manifest V3', 'TypeScript', 'Crypto'],
    sections: [],
  },
  {
    slug: 'clipt',
    title: 'clipt',
    description:
      'A terminal clipboard manager. Copies text, files, or command output to the clipboard, keeps a local SQLite history, and lets you pin, search, share, or delete entries from the CLI.',
    category: 'CLI',
    year: '2025',
    status: 'Open Source',
    role: 'Creator',
    github: 'https://github.com/xibhi/clipt',
    color: '#10b981',
    techStack: ['CLI', 'SQLite'],
    sections: [],
  },
  {
    slug: 'pigos',
    title: 'PigOS',
    description:
      'An opinionated Hyprland setup for Arch Linux — compositor, bar, launcher, locker, idle daemon, built to understand the full stack.',
    category: 'System',
    year: '2025',
    status: 'Open Source',
    role: 'Creator',
    github: 'https://github.com/xibhi/PigOS',
    color: '#3b82f6',
    techStack: ['Arch Linux', 'Hyprland'],
    sections: [],
  },
  {
    slug: 'cve-2025-26206',
    title: 'CVE-2025–26206',
    description:
      'Behind CVE-2025–26206: discovering a critical Cross-Site Request Forgery (CSRF) privilege escalation vulnerability at 16.',
    category: 'Writeup',
    year: '2025',
    status: 'Published',
    role: 'Security Researcher',
    href: 'https://xibhi.pages.dev/writeups/CVE-2025-26206',
    github: 'https://github.com/xibhi/CVE-2025-26206',
    color: '#ef4444',
    techStack: ['Security', 'CSRF', 'CVE'],
    sections: [],
  },
];

export const SITE_PROFILE = {
  name: 'Sibhi Balamurugan',
  role: 'Systems & Security',
  handle: 'xibhi',
  email: '',
  siteUrl: 'https://xibhi.pages.dev',
  copyrightYear: 2026,
  about: {
    bio: [
      'I build systems, I break systems, I build systems that build systems, and I build systems that break systems.',
      'Started programming at 13, exploring Cyber Security, software, and hardware — Senior Director at Secure Worldz & Freelancer on Upwork.',
    ],
  },
  socials: {
    github: {
      url: 'https://github.com/xibhi',
      handle: 'xibhi',
    },
    twitter: {
      url: 'https://x.com/xibhi_',
      handle: '@xibhi_',
    },
    linkedin: {
      url: 'https://www.linkedin.com/in/sibhibalamurugan',
      handle: 'sibhibalamurugan',
    },
    discord: {
      url: 'https://discord.com/users/xibhi',
      handle: 'xibhi',
    },
  },
} as const;

export interface SpotLink {
  label: string;
  href: string;
}

export interface Spot {
  key: string;
  title: string;
  kicker: string;
  body: readonly string[];
  tags?: readonly string[];
  links?: readonly SpotLink[];
}

export const ABOUT_SPOT: Spot = {
  key: 'about',
  title: 'Sibhi Balamurugan',
  kicker: 'The home base',
  body: SITE_PROFILE.about.bio,
  tags: ['Web App Exploitation', 'Wireless Security', 'Automation'],
};

export const CONTACT_SPOT: Spot = {
  key: 'contact',
  title: 'Get in Touch',
  kicker: 'The far shore',
  body: [
    "Want to chat? Just shoot me a DM on Discord (xibhi) or check out my writeups and repos.",
  ],
  links: [
    { label: 'Discord DM', href: SITE_PROFILE.socials.discord.url },
    { label: 'GitHub', href: SITE_PROFILE.socials.github.url },
    { label: 'X', href: SITE_PROFILE.socials.twitter.url },
    { label: 'LinkedIn', href: SITE_PROFILE.socials.linkedin.url },
  ],
};

export const ISLAND_SPOTS: Spot[] = [
  ABOUT_SPOT,
  ...PROJECTS.slice(0, 4).map((project, index): Spot => {
    const links: SpotLink[] = [];
    if (project.href) links.push({ label: 'Live', href: project.href });
    if (project.github) links.push({ label: 'Source code', href: project.github });
    return {
      key: `project-${project.slug}`,
      title: project.title,
      kicker: `Project 0${index + 1}`,
      body: [project.description],
      tags: project.techStack,
      links,
    };
  }),
  CONTACT_SPOT,
];
