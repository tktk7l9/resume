import { profile } from "@/data/profile";
import { sideProjects } from "@/data/side-projects";
import type { Localized } from "@/i18n/config";

export type ProjectLink = {
  label: Localized<string>;
  url: string;
};

export type Project = {
  title: Localized<string>;
  url: string;
  summary: Localized<string>;
  highlights: Localized<string[]>;
  tags: string[];
  /** Secondary links shown under the highlights (e.g. the portal's blog). */
  links?: ProjectLink[];
};

// Figures come from public sources only: the portal's header totals, each
// public repository's README / content on origin/main, and the live sites.
// Last checked 2026-12-23 (each repository's origin/main, the live sitemaps and the portal's
// header totals on that day).
export const projects: Project[] = [
  {
    title: {
      ja: "個人開発ポータル — my-apps-portal",
      en: "Personal apps portal — my-apps-portal",
    },
    url: profile.portfolioUrl,
    summary: {
      ja: `業務外で続けている個人開発 ${sideProjects.apps} 作品（うち公開中 ${sideProjects.liveApps}）を一覧にしたポートフォリオ。作品ごとに Lighthouse・テストカバレッジ・依存パッケージの脆弱性・シークレット検出の計測値を載せ、ヘッダーで自動集計しています。各アプリの設計・技術選定・更新内容は開発ブログに書いています。`,
      en: `A portfolio of the ${sideProjects.apps} side projects I keep running outside client work (${sideProjects.liveApps} of them live). Each entry carries its measured Lighthouse scores, test coverage, dependency vulnerabilities and secret-scan results, and the header totals them automatically. A development blog covers the design, technology choices and updates behind each app.`,
    },
    highlights: {
      ja: [
        `テスト総数 ${sideProjects.tests} 件。Lighthouse Performance は計測した ${sideProjects.measuredApps} 作品の平均 ${sideProjects.averagePerformance}（${sideProjects.measuredApps} 作品すべてが 90 点以上）`,
        "作品ごとに構成を選び分けている: Next.js App Router・Astro・SvelteKit・TanStack Start・Vite のほか、SwiftUI の macOS アプリも",
        "学習アプリ: AI Primer（24 トラック 149 レッスン）、CSS Atelier（106 トラック 305 レッスン）、GLSL Atelier（60 トラック 208 レッスン）、Snippet Sprint（32 言語 700 問）",
        "Three.js を使う作品は動的 import で初期バンドルから外し、常時 3D 描画でもモバイルの Lighthouse を落とさない",
      ],
      en: [
        `${sideProjects.tests} tests in total; the ${sideProjects.measuredApps} apps measured on Lighthouse average ${sideProjects.averagePerformance} for Performance, all ${sideProjects.measuredApps} of them at 90 or above`,
        "The stack is chosen per app — Next.js App Router, Astro, SvelteKit, TanStack Start and Vite on the web, plus a macOS app in SwiftUI",
        "Learning apps: AI Primer (24 tracks, 149 lessons), CSS Atelier (106 tracks, 305 lessons), GLSL Atelier (60 tracks, 208 lessons) and Snippet Sprint (700 problems across 32 languages)",
        "Apps built on Three.js load it through dynamic imports, keeping mobile Lighthouse scores up even with continuous 3D rendering",
      ],
    },
    tags: [
      "Next.js",
      "SvelteKit",
      "TanStack Start",
      "Vite",
      "Three.js",
      "Cloudflare Workers",
      "Performance",
    ],
    links: [
      {
        label: { ja: "開発ブログ", en: "Development blog" },
        url: `${profile.portfolioUrl}blog`,
      },
    ],
  },
  {
    title: {
      ja: "Somewhere Now — 世界のライブカメラ",
      en: "Somewhere Now — live cameras worldwide",
    },
    url: "https://somewhere-now.saitotakuya0719.workers.dev/",
    summary: {
      ja: "93 の国と地域、3,602 地点の YouTube ライブカメラを、地図と地球儀から選んでアプリ内で見られる Web アプリ（日本語 / English）。昼夜の境界、現地時刻と天気、最大 4 画面の同時表示に対応しています。",
      en: "A web app for browsing 3,602 YouTube live cameras across 93 countries and regions from a map or a globe, and watching them in place (Japanese / English). It draws the current day–night line and shows local time and weather, with up to four streams side by side.",
    },
    highlights: {
      ja: [
        "カメラの定義（バンドル同梱）と生存状態（Cloudflare KV）を分け、Cron が 10 分ごとに生存確認を回して、死んだリンクを地図に残さない",
        "YouTube Data API の無料枠 10,000 units/日 に対し、確認・再探索の頻度を設計して上限 8,000 units に収める",
      ],
      en: [
        "Separates camera definitions (bundled) from live status (Cloudflare KV); a Cron Trigger runs liveness checks every 10 minutes so the map does not fill up with dead links",
        "Schedules liveness checks and rediscovery to stay under 8,000 of the YouTube Data API's free 10,000 daily units",
      ],
    },
    tags: ["Cloudflare Workers", "KV", "Cron Triggers", "MapLibre GL", "Vite"],
  },
  {
    title: {
      ja: "Service Anatomy — サービス解剖マガジン",
      en: "Service Anatomy — a magazine that dissects services",
    },
    url: "https://serviceanatomy.com/",
    summary: {
      ja: "人気サービスを、サービス解説・UX 分析・技術構成の推定・ビジネスモデルの 4 面から公開情報をもとに読み解く日英バイリンガルの分析マガジン。記事 157 本と、2 サービスを突き合わせる比較解剖 66 本を掲載しています。記事のデータから、AI 学習への利用・情報漏えい・発表済みの値上げや規約変更の 3 つの一覧も作ります。",
      en: "A bilingual (Japanese / English) magazine that analyses popular services from public information on four fronts: what the service does, its UX, its likely technology stack and its business model. It carries 157 articles plus 66 head-to-head comparisons. The same data feeds three lists: whether each service trains AI on your content, data leaks, and announced price and terms changes.",
    },
    highlights: {
      ja: [
        "Next.js から Astro 7 へ移行し、React の JavaScript をブラウザに送らない静的サイトに（sitemap 3,444 URL）。ホームの転送量は 206KB から 51KB になり、本文は全ページで移行前と一致することを機械的に確認",
        "日英の項目一致や、確度「確認済み」の技術に一次情報 URL を必須とするなど、全記事の整合性をテストで CI 強制",
      ],
      en: [
        "Migrated from Next.js to Astro 7 as a static site that ships no React JavaScript (3,444 URLs in the sitemap): the home page went from 206 KB to 51 KB transferred, and a script confirmed that every page body matches the old build",
        "Tests enforced in CI keep every article consistent — matching language-neutral fields across Japanese and English, and a primary-source URL for every technology marked as confirmed",
      ],
    },
    tags: ["Astro", "React", "unified / remark", "Cloudflare Workers", "i18n"],
  },
  {
    title: {
      ja: "chronoscroll — 歴史ニュース年表",
      en: "chronoscroll — a scrolling timeline of history",
    },
    url: "https://chronoscroll.saitotakuya0719.workers.dev/",
    summary: {
      ja: "1829 年から現在までの国内外の出来事 27,738 件を、ズームで詳しさが変わる縦スクロール年表で読める Web アプリ。Wikipedia の年ページをビルド時のデータパイプラインで解析し、注目度をスコアリングしています。テーマ別の特集 68 本（2,063 件）を読み物として通読することもできます。",
      en: "A vertical, zoomable timeline of 27,738 events in Japan and worldwide from 1829 to today — the closer you zoom, the more detail appears. A build-time data pipeline parses Wikipedia's year pages and scores each event for prominence. Sixty-eight themed collections (2,063 events) can also be read end to end.",
    },
    highlights: {
      ja: [
        "SvelteKit 3 + Svelte 5 の静的サイト。可視範囲だけを描画する仮想化タイムラインで、毎フレームのズームとスクロールに追従",
        "出来事ごとの静的 HTML は R2 に置いて Worker から返し、静的アセットと分けて配信",
      ],
      en: [
        "A static SvelteKit 3 + Svelte 5 site; a virtualised timeline renders only what is on screen, keeping up with zoom and scroll on every frame",
        "Per-event static HTML pages live in R2 and are served by a Worker, separately from the static assets",
      ],
    },
    tags: ["SvelteKit", "Svelte 5", "Cloudflare Workers", "R2", "BM25"],
  },
];
