export type ExperienceEntry = {
  company: string;
  location: string;
  current?: boolean;
  roles: { title: string; period: string }[];
};

export type SkillGroup = {
  category: string;
  practice: string[];
  tools: string[];
};

export type Project = {
  title: string;
  description: string;
  url: string;
  tags: string[];
};

export type ContactGroup = {
  label: string;
  links: { name: string; url: string; external: boolean }[];
};

export const portfolio = {
  profile: {
    name: "th3n00bd3v",
    roles: ["Software Tester", "Cyber Security", "IT Enthusiast", "Constant Learner"],
    currentStatus: "Software QA at Echelon Consulting, Ahmedabad",
    avatar: {
      webp: "/images/avatar.webp",
      png: "/images/avatar.png",
      alt: "th3n00bd3v portrait",
    },
  },
  resume: {
    label: "Download resume",
    url: "/sabarishiyer_resume.pdf",
  },
  contactGroups: [
    {
      label: "Social",
      links: [
        { name: "LinkedIn", url: "https://www.linkedin.com/in/sabarish-iyer-b624351b5", external: true },
        { name: "Dev.to", url: "https://dev.to/th3n00bd3v", external: true },
        { name: "Letterboxd", url: "https://letterboxd.com/zabilac/", external: true },
        { name: "Reddit", url: "https://www.reddit.com/u/th3n00bd3v/", external: true },
        { name: "X", url: "https://x.com/th3n00bd3v", external: true },
      ],
    },
    {
      label: "Repos",
      links: [
        { name: "GitHub", url: "https://github.com/th3n00bd3v", external: true },
        { name: "GitLab", url: "https://gitlab.com/users/th3n00bd3v/projects", external: true },
      ],
    },
    {
      label: "Email",
      links: [
        { name: "siyer8798@proton.me", url: "mailto:siyer8798@proton.me", external: false },
        { name: "iyer8798@gmail.com", url: "mailto:iyer8798@gmail.com", external: false },
      ],
    },
  ] satisfies ContactGroup[],
  experience: [
    {
      company: "Echelon Consulting, L.L.C.",
      location: "Ahmedabad",
      current: true,
      roles: [{ title: "Software QA", period: "September 2025 — Present" }],
    },
    {
      company: "IMS, IIT Gandhinagar",
      location: "Gandhinagar",
      roles: [
        { title: "IT Operator - II", period: "July 2024 — September 2025" },
        { title: "Software Tester", period: "July 2021 — June 2024" },
      ],
    },
  ] satisfies ExperienceEntry[],
  skills: [
    {
      category: "Testing",
      practice: ["Manual", "Functional", "Integration", "E2E", "Database", "API"],
      tools: ["Selenium", "Cypress"],
    },
    {
      category: "Programming and scripting",
      practice: ["HTML/CSS", "JavaScript", "Python", "Bash"],
      tools: ["VSCode", "Codex"],
    },
    {
      category: "IT and infrastructure",
      practice: ["Virtualization", "Operating system"],
      tools: ["Docker", "Virtualbox", "VMWare", "Windows", "Linux (Ubuntu, Kali)"],
    },
    {
      category: "Soft skills",
      practice: ["Test case documentation", "Test suite documentation", "Problem solving", "Learning ability"],
      tools: ["MS Office Suite", "Google Suite", "Figma"],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      title: "Software Tools Repository",
      description: "A curated list of software tools for testing, system administration and general IT tasks.",
      url: "https://th3n00bd3v.github.io/software_tools_repo",
      tags: ["HTML", "Tailwind CSS"],
    },
    {
      title: "Explain like a 5-year old",
      description: "Simplifying concepts into easy-to-understand language.",
      url: "https://explaineasily.netlify.app/",
      tags: ["React", "Netlify"],
    },
    {
      title: "Apps Report Generator",
      description: "Utility script to generate comprehensive reports of installed software.",
      url: "https://github.com/th3n00bd3v/Installed-Apps-List",
      tags: ["PowerShell", "CLI"],
    },
    {
      title: "Devtools Suite",
      description: "Browser-based utility suite designed to streamline common developer/tester workflows.",
      url: "https://th3n00bd3v.github.io/devtools_suite",
      tags: ["HTML/CSS", "JavaScript"],
    },
    {
      title: "Work Pulse",
      description: "A time calculator app for tracking work time and breaks for better time management.",
      url: "https://th3n00bd3v.github.io/workpulse",
      tags: ["HTML/CSS", "JavaScript"],
    },
  ] satisfies Project[],
};
