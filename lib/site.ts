/**
 * Base path for static hosting under a sub-path (e.g. GitHub Pages project
 * sites). Empty for root deployments such as Vercel.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const SITE = {
  liveUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://sanjitkc339-rgb.github.io/nexlevr-services",
  originalUrl: "https://www.nexlevr.app",
  repoUrl: "https://github.com/sanjitkc339-rgb/nexlevr-services",
  whatsappUrl: "https://wa.me/917603914829?text=Hi%20NexLevr",
} as const;

export const NAV_LINKS = [
  { label: "Nexus", href: SITE.originalUrl, active: true },
  { label: "Proof", href: `${SITE.originalUrl}/proof`, active: false },
  { label: "Tasks", href: `${SITE.originalUrl}/tasks`, active: false },
  { label: "Internship", href: `${SITE.originalUrl}/rules`, active: false },
] as const;
