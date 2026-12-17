export interface ProjectItem {
  slug: string;
  name: string;
  description: string;
  url: string;
  github?: string;
  stars?: number;
  accent?: string;
  bgClass?: string;
  mark?: string;
  monogram?: string;
  previews: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "phake",
    name: "Phake",
    description:
      "A Chrome extension (Manifest V3) that fills forms with fake identity data instead of your real information.",
    url: "https://phake.pages.dev/",
    github: "https://github.com/xibhi/Phake",
    stars: 1,
    accent: "#6366f1",
    monogram: "Ph",
    previews: [],
  },
  {
    slug: "clipt",
    name: "clipt",
    description:
      "A terminal clipboard manager with local SQLite history, pinning, search, and sharing from the command line.",
    url: "https://github.com/xibhi/clipt",
    github: "https://github.com/xibhi/clipt",
    stars: 1,
    accent: "#10b981",
    monogram: "cl",
    previews: [],
  },
  {
    slug: "pigos",
    name: "PigOS",
    description:
      "An opinionated Hyprland setup for Arch Linux — compositor, bar, launcher, locker, and idle daemon.",
    url: "https://github.com/xibhi/PigOS",
    github: "https://github.com/xibhi/PigOS",
    accent: "#3b82f6",
    monogram: "Pi",
    previews: [],
  },
  {
    slug: "cve-2025-26206",
    name: "CVE-2025–26206",
    description:
      "Behind CVE-2025–26206: discovering a critical CSRF privilege escalation vulnerability at 16.",
    url: "https://xibhi.pages.dev/writeups/CVE-2025-26206",
    github: "https://github.com/xibhi/CVE-2025-26206",
    stars: 0,
    accent: "#ef4444",
    monogram: "CVE",
    previews: ["/writing-cve.webp"],
  },
  {
    slug: "penquin",
    name: "Why My Penquin Walked Toward the Mountain",
    description:
      "Reflections on building V2, maintenance math, and knowing when to walk away from a product.",
    url: "https://xibhi.pages.dev/writeups/Penquin",
    accent: "#0ea5e9",
    monogram: "Pq",
    previews: ["/writing-penquin.webp"],
  },
  {
    slug: "plumcake",
    name: "plumcake",
    description: "A sweet way to run AppImages on Linux.",
    url: "https://github.com/xibhi/plumcake",
    github: "https://github.com/xibhi/plumcake",
    stars: 0,
    accent: "#a855f7",
    monogram: "pc",
    previews: [],
  },
];

export interface WorkItem {
  company: string;
  role: string;
  dates: string;
  location: string;
  href: string;
  description: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  dates: string;
  href: string;
}

export interface ReadItem {
  title: string;
  href: string;
  type: "Article" | "Essay" | "Video" | "Talk";
}

export const WORK: WorkItem[] = [
  {
    company: "Secure Worldz",
    role: "Senior Director",
    dates: "Sep 2024 – Present",
    location: "Remote",
    href: "#",
    description:
      "Where I was able to network, acquire experience and earn knowledge. This company set the start of my professional career. I dealt with various web development and security technologies.",
  },
  {
    company: "Upwork",
    role: "Freelancer",
    dates: "Jul 2022 – Present",
    location: "Remote",
    href: "https://www.upwork.com",
    description:
      "Freelancing is one of the best ways to acquire amazing knowledge and experience from the designers, developers and hustlers all over the world, from sitting in my home. I always freelance when I feel I reached an impasse, to get myself moving.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    school: "Sri Ramakrishna College of Arts and Science",
    degree: "B.Sc. Electronics and Communication Systems",
    dates: "Aug 2025 – Apr 2028",
    href: "https://srcas.ac.in/",
  },
];

export const SKILLS: string[] = [
  "Web App Exploitation",
  "Wireless Security Assessment",
  "Scripting and Automation",
  "2D/3D Concept Design",
  "Physics Programming",
];

export const READS: ReadItem[] = [
  { title: "How to Fail at Almost Everything and Still Win Big", href: "https://www.youtube.com/watch?v=uy6-fq8PwNk", type: "Video" },
  { title: "24 Cognitive Biases", href: "https://www.youtube.com/watch?v=IRfv49wTkfw", type: "Video" },
  { title: "Pmarca Guide to Career Planning: Introduction", href: "https://pmarchive.com/guide_to_career_planning_part0.html", type: "Article" },
  { title: "The Melting Ice Cube, Airchat & Pieter Levels", href: "https://www.littlealmanack.com/p/the-melting-ice-cube-airchat-and?open=false#%C2%A7best-book-passage-no-context-needed", type: "Article" },
  { title: "Edutainment is Not Learning", href: "https://giansegato.com/essays/edutainment-is-not-learning", type: "Article" },
  { title: "How to Do Great Work", href: "https://www.paulgraham.com/greatwork.html", type: "Essay" },
  { title: "Crony Beliefs", href: "https://meltingasphalt.com/crony-beliefs/", type: "Essay" },
  { title: "The Techno-Optimist Manifesto", href: "https://a16z.com/the-techno-optimist-manifesto/", type: "Essay" },
  { title: "What You'll Wish You'd Known", href: "https://www.paulgraham.com/hs.html", type: "Essay" },
  { title: "The Tao of Seneca", href: "https://tim.blog/2017/07/06/tao-of-seneca/", type: "Article" },
  { title: "Life is Not Short", href: "https://dkb.show/post/life-is-not-short", type: "Article" },
  { title: "High Agency", href: "https://www.highagency.com/", type: "Article" },
  { title: "Notes on Puzzles", href: "https://nabeelqu.substack.com/p/notes-on-puzzles", type: "Article" },
  { title: "You and Your Research", href: "https://fs.blog/great-talks/richard-hamming-your-research/", type: "Talk" },
  { title: "Priming", href: "https://thedecisionlab.com/biases/priming", type: "Article" },
  { title: "The Lost Art of Logarithms", href: "https://www.lostartoflogarithms.com/", type: "Article" },
  { title: "Work Hard", href: "https://terrytao.wordpress.com/career-advice/work-hard/", type: "Article" },
  { title: "Advice to Young People, The Lies I Tell Myself", href: "https://jxnl.github.io/blog/writing/2024/06/01/advice-to-young-people/", type: "Article" },
  { title: "What I Wish Someone Had Told Me", href: "https://blog.samaltman.com/what-i-wish-someone-had-told-me", type: "Article" },
  { title: "How To Be Successful", href: "https://blog.samaltman.com/how-to-be-successful", type: "Article" },
  { title: "294 The Five Laws Of Stupidity", href: "https://youtu.be/3O9FFrLpinQ", type: "Video" },
];

export const LLMS_TEXT = `# Sibhi Balamurugan (xibhi)

> I build systems, I break systems, I build systems that build systems, and I build systems that break systems.

Started programming at the age of 13, I got a keen interest towards Cyber Security and have explored multiple dimensions of it. I progressively worked on multiple technologies ranging from software to security to hardware, which gave me a brief exposure towards the industry. You can contact me for a coke or to get your idea into code or to consult for your software, security or hardware needs.

## Experience & Education

- Secure Worldz — Senior Director (Sep 2024 – Present, Remote)
- Upwork — Freelancer (Jul 2022 – Present, Remote)
- Sri Ramakrishna College of Arts and Science — B.Sc. Electronics and Communication Systems (Aug 2025 – Apr 2028)

## Skills

- Web App Exploitation
- Wireless Security Assessment
- Scripting and Automation
- 2D/3D Concept Design
- Physics Programming

## Projects & Writeups

- Phake: A Chrome extension (Manifest V3) that fills forms with fake identity data instead of your real information. Also ships an encrypted local vault and disposable email inboxes. [Website](https://phake.pages.dev/) · [GitHub](https://github.com/xibhi/Phake)
- clipt: A terminal clipboard manager with local SQLite history, pinning, search, and sharing from the CLI. [GitHub](https://github.com/xibhi/clipt)
- PigOS: An opinionated Hyprland setup for Arch Linux (compositor, bar, launcher, locker, idle daemon). [GitHub](https://github.com/xibhi/PigOS)
- plumcake: A sweet way to run AppImages. [GitHub](https://github.com/xibhi/plumcake)
- Behind CVE-2025–26206: Security writeup on discovering a critical CSRF vulnerability at 16. [Writeup](https://xibhi.pages.dev/writeups/CVE-2025-26206) · [GitHub](https://github.com/xibhi/CVE-2025-26206)
- Why My Penquin Walked Toward the Mountain: Essay on building V2 and maintenance math. [Writeup](https://xibhi.pages.dev/writeups/Penquin)

## Links

- [Portfolio](https://xibhi.pages.dev)
- [Writeups](https://xibhi.pages.dev/writeups)
- [GitHub](https://github.com/xibhi)
- [X](https://x.com/xibhi_)
- [LinkedIn](https://www.linkedin.com/in/sibhibalamurugan)
- [Instagram](https://www.instagram.com/_xibhi_)
- [Discord](https://discord.com/users/xibhi)
`;
