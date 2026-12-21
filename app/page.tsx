import ServicesSection from "@/components/ServicesSection";
import SiteHeader from "@/components/SiteHeader";
import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <div id="top" className="flex flex-1 flex-col bg-sand">
      <SiteHeader />

      <main className="flex-1 pt-24 sm:pt-28">
        <ServicesSection />
      </main>

      <footer className="bg-sand px-5 pb-8 sm:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 border-t border-ink/10 pt-6 text-[13px] font-medium text-ink/60 sm:flex-row sm:items-center">
          <p className="max-w-[560px]">
            Unofficial rebuild of the nexlevr.app services section for the
            Nexlevr AI-Native Full-Stack internship,{" "}
            <span className="text-ink">Quest 01</span>. Built from scratch with
            Next.js and Tailwind CSS.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={SITE.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              Original
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-3.5"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
            <a
              href={SITE.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              GitHub repo
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-3.5"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
