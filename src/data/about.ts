import { sideProjects } from "@/data/side-projects";
import type { Localized } from "@/i18n/config";
import { careerStarts, formatExperienceYears } from "@/lib/experience-years";

type Strength = {
  title: Localized<string>;
  body: Localized<string>;
};

export type About = {
  headline: Localized<string>;
  summary: Localized<string>;
  strengths: Strength[];
};

const headline: Localized<string> = {
  ja: "フロントエンドを軸に、API・データベース・デプロイまで一人で立ち上げるフルスタックエンジニア",
  en: "Full-stack engineer who builds from the frontend through APIs, databases and deployment.",
};

const strengths: Strength[] = [
  {
    title: {
      ja: "ユーザー価値起点の UI / UX 設計",
      en: "User-value-driven UI / UX design",
    },
    body: {
      ja: "「画面を作る」前に、ユーザーがそのプロダクトに何を期待するかを言語化することを大切にしています。表現系の学部出身ということもあり、視線誘導・情報密度・余白・トーンといった非機能要件にこだわり、デザイナーや PM と仮説をすり合わせながら実装を進めます。Human Interface Guidelines / WCAG / shadcn のような既存ガイドラインを尊重しつつ、必要に応じてプロダクト固有のパターンを提案します。",
      en: "Before opening a code editor I try to put into words what the user expects from the product. With a performing-arts background I pay close attention to visual hierarchy, density, whitespace and tone, and partner with designers and PMs to validate hypotheses early. I respect existing guidelines (HIG, WCAG, shadcn patterns) while proposing product-specific variations when they better serve the user.",
    },
  },
  {
    title: {
      ja: "パフォーマンス最適化と計測ベースの品質改善",
      en: "Performance optimization grounded in measurement",
    },
    body: {
      ja: `Lighthouse / Web Vitals / バンドル分析を日常的に使い、「速くなった気がする」ではなく数値で語れる改善を積み重ねます。個人開発では Three.js などの重量級ライブラリの動的 import、レンダーブロッキング CSS の削減、常時 3D 描画するページの適応フレームレートなどを積み重ねてきました。${sideProjects.apps} 作品のテスト総数は ${sideProjects.tests} 件、Lighthouse Performance は計測した ${sideProjects.measuredApps} 作品の平均が ${sideProjects.averagePerformance}（${sideProjects.measuredApps} 作品すべてが 90 点以上）で、作品ごとの計測値はポートフォリオで公開しています。チーム開発でも、Storybook・Vitest・型安全・CI/CD まで含めた DX 改善で「壊しにくいフロントエンド」を作ることを意識しています。`,
      en: `I rely on Lighthouse, Web Vitals and bundle analysis day-to-day so improvements can be discussed as numbers, not hunches. On my own projects that has meant dynamic imports for heavy libraries such as Three.js, removing render-blocking CSS, and adaptive frame rates for pages that render 3D continuously. My ${sideProjects.apps} side projects carry ${sideProjects.tests} tests in total, and the ${sideProjects.measuredApps} measured on Lighthouse average ${sideProjects.averagePerformance} for Performance, all ${sideProjects.measuredApps} of them at 90 or above — with every app's figures published on my portfolio. On client teams I extend the same mindset to DX: Storybook documentation, Vitest coverage, type safety and CI/CD pipelines so the frontend stays hard to break.`,
    },
  },
  {
    title: {
      ja: "AI ツールの利用と、開発フローそのものの設計",
      en: "Using AI tools — and designing the workflow around them",
    },
    body: {
      ja: "業務では Claude Code / GitHub Copilot / ChatGPT / Gemini を日常の開発に組み込んでいます。コードを書かせる用途に留めず、コードレビュー・リファクタリング・テスト作成まで任せる範囲を広げ、実装したコードは必ず AI で確認して「他の人が読んで分かるか」を基準に整えてから出すようにしています。個人開発ではそこから一歩進めて、開発フローそのものを設計しています。Claude Code の個人スキルを 10 本自作し、subagent で調査と実装を並行させ、CI にテストカバレッジ 100% ゲート・Lighthouse ゲート・gitleaks・npm audit を組み込んで、AI が書いたコードを人手のレビュー前に機械で落とす形にしています。生成 AI で量を出すほど機械的な検証が要る、という前提です。業務ではまだ使う側ですが、個人で設計まで踏み込んできたため、チームへの AI 活用の導入や品質ゲートの整備を担う役割にも関われると考えています。",
      en: "On client work I build Claude Code, GitHub Copilot, ChatGPT and Gemini into everyday development. Rather than limiting them to writing code, I have widened what I delegate to include code review, refactoring and test authoring — and I check every change with AI against a single bar: will another engineer be able to read this? On my own projects I go a step further and design the workflow itself: ten custom Claude Code skills, subagents that run research and implementation in parallel, and a CI pipeline gating on 100% test coverage, Lighthouse, gitleaks and npm audit — so anything AI writes is caught by a machine before it reaches human review. The more volume you generate with AI, the more mechanical verification you need. On client teams I am still a user of these tools, but because I have designed the workflow myself, I am ready to take on introducing AI practice to a team and building the quality gates that go with it.",
    },
  },
  {
    title: {
      ja: "学習速度と自走力",
      en: "Self-directed learning and execution",
    },
    body: {
      ja: "新しい技術領域に対して、ドキュメント・公式リポジトリ・実プロダクトのコードを読み比べながら自分で検証する習慣を持っています。Next.js App Router、SvelteKit、TanStack Start、Vite、Tailwind CSS v4、Three.js といった複数の構成を業務外で実際に触り、得た知見をクライアント案件に持ち込んでいます。アサインされた範囲を超えて動くことを意識しており、管理画面の案件ではチームの稼働状況を相談したうえで、未経験だった Go に自主的に手を挙げ、カルテ情報の取得・削除をバックエンドからフロントエンドまで一通り実装しました。",
      en: "When picking up a new technology I cross-read documentation, the official repo, and real-world code, then validate it with a working prototype. I have shipped side projects on Next.js App Router, SvelteKit, TanStack Start, Vite, Tailwind CSS v4 and Three.js, and feed what I learn back into client work. I deliberately step outside my assigned scope: on the admin-dashboard project I talked through the team's capacity, volunteered for Go despite having no prior experience with it, and implemented medical-record fetch / delete end-to-end from backend to frontend.",
    },
  },
];

function buildSummary(now: Date): Localized<string> {
  const engineer = formatExperienceYears(careerStarts.engineer, now);
  const frontend = formatExperienceYears(careerStarts.frontend, now);
  const remote = formatExperienceYears(careerStarts.remote, now);

  return {
    ja: `エンジニア歴 ${engineer.ja}・フロントエンド ${frontend.ja}。Next.js / React / TypeScript を軸に、業務委託として複数クライアントの新規プロダクト開発・既存サービスのリニューアルに参加しています。現在は DMM.com でライブチャットサービスを Next.js へ置き換えるリプレイス案件にフロントエンドとして参画しています。前案件では自動車サービスの査定申し込み機能を担当し、リリース後はアンケート・クチコミ機能の追加開発も行いました。フルリモート歴 ${remote.ja}で、Slack を中心としたチャットコミュニケーションにより BE / デザイナー / QA と日々チーム開発を行います。Claude Code をはじめとする AI ツールを日常の開発に組み込み、実装だけでなくコードレビューやリファクタリング、テスト作成にも活用しています。担当範囲はフロントエンドに閉じず、管理画面のリニューアルでは未経験だった Go に手を挙げてバックエンドまで一通り実装し、採用サイト 2 件はエンジニア一人体制で技術選定・CMS 設計・ホスティングまで担当しました。個人開発では Cloudflare Workers + D1 / KV / R2 や Supabase の RLS まで自分で組んでいます。立教大学映像身体学科で学んだ「ユーザーの体験を起点に設計する」視点を活かし、UI 実装からパフォーマンス計測・改善まで担当。業務外でも 20 作品の個人開発を継続し、新しいフレームワークやベストプラクティスを実プロジェクトで検証しています。`,
    en: `${engineer.en} as an engineer, ${frontend.enValue} as a frontend specialist. I work as a contract frontend engineer on Next.js / React / TypeScript projects, from greenfield builds to long-running redesigns. I am currently at DMM.com, replacing the frontend of a live-chat service with Next.js; before that I owned the vehicle-appraisal request feature of an automotive service, followed by its survey and review functionality. With ${remote.en} of fully-remote experience I collaborate daily with backend, design and QA over Slack-based chat. I build AI tools such as Claude Code into everyday development — not only for writing code but for review, refactoring and tests. My scope does not stop at the frontend: on an admin-dashboard renewal I volunteered for Go and implemented the backend end-to-end, and I built two recruitment sites single-handed — technology selection, CMS schema and hosting included. On personal projects I run Cloudflare Workers with D1 / KV / R2 and Supabase row-level security myself. My background in performance/film studies at Rikkyo University shapes how I design from the user experience inward — covering UI, accessibility, and performance instrumentation. Outside client work I maintain 20 personal projects to validate new frameworks and best practices against real workloads.`,
  };
}

/** Experience years from `now`. With SSG it is frozen at the build (deploy) date. */
export function getAbout(now = new Date()): About {
  return {
    headline,
    summary: buildSummary(now),
    strengths,
  };
}
