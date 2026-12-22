import type { Localized } from "@/i18n/config";

export type SkillCategory = {
  title: Localized<string>;
  /** A plain string is a name written the same in both languages. */
  skills: (string | Localized<string>)[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: {
      ja: "プログラミング言語",
      en: "Languages",
    },
    skills: [
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "SCSS",
      "Go",
      "Python",
      "SQL",
    ],
  },
  {
    title: {
      ja: "フレームワーク / ライブラリ",
      en: "Frameworks / Libraries",
    },
    skills: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Mantine",
      "Radix UI",
      "MUI",
      "shadcn/ui",
      "Jotai",
      "Zustand",
      "React Hook Form",
      "zod",
      "GraphQL",
      "Apollo Client",
    ],
  },
  {
    title: {
      ja: "データベース / クラウド",
      en: "Databases / Cloud",
    },
    skills: [
      "PostgreSQL",
      "MySQL",
      "GCP",
      "AWS",
      "Cloudflare",
      "Firebase",
      "Docker",
    ],
  },
  {
    title: {
      ja: "ツール",
      en: "Tooling",
    },
    skills: [
      "Git",
      "GitHub",
      "GitLab",
      "VS Code",
      "Storybook",
      "Vitest",
      "Jest",
      "Testing Library",
      "Webpack",
      "Vite",
      "microCMS",
      "Figma",
      "Slack",
      "Notion",
      "Confluence",
      "Jira",
      "Asana",
      "DocBase",
      "Claude Code",
      "ChatGPT",
      "Gemini",
      "GitHub Copilot",
    ],
  },
  {
    title: {
      ja: "その他",
      en: "Practices",
    },
    skills: [
      { ja: "アジャイル", en: "Agile" },
      { ja: "スクラム", en: "Scrum" },
      "CI/CD",
      "Lighthouse",
      "Web Vitals",
      {
        ja: "アクセシビリティ（WCAG / HIG）",
        en: "Accessibility (WCAG / HIG)",
      },
    ],
  },
];
