/**
 * Totals of the side projects, quoted on both the home page (about.ts) and the projects page (projects.ts).
 * They match the header of my-apps-portal; update them here only, so the two pages cannot disagree.
 * Last checked 2026-12-23.
 */
export const sideProjects = {
  apps: 20,
  liveApps: 19,
  tests: "20,961",
  /** Apps with a Lighthouse measurement, all of them at 90 or above for Performance. */
  measuredApps: 18,
  averagePerformance: "96.8",
} as const;
