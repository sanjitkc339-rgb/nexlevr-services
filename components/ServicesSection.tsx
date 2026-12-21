"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { ArrowIcon } from "@/components/SiteHeader";

type Practice = {
  id: string;
  number: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  tags: string[];
  href: string;
};

const PRACTICES: Practice[] = [
  {
    id: "automate",
    number: "01",
    name: "Automate",
    category: "AI agents and automation",
    tagline: "Your business, running on autopilot.",
    description:
      "AI agents and automated workflows that handle sales, support and operations around the clock, so your team scales output without scaling headcount.",
    tags: ["AI agents", "Workflow automation", "AI copilots"],
    href: `${SITE.originalUrl}/ai-automation`,
  },
  {
    id: "elevate",
    number: "02",
    name: "Elevate",
    category: "AI-powered brands and digital experiences",
    tagline: "Brands customers can't scroll past.",
    description:
      "Identity, websites and launch films made faster and sharper with AI, crafted to win trust in seconds and convert attention into customers.",
    tags: ["Brand identity", "High-converting websites", "AI visuals"],
    href: `${SITE.originalUrl}/branding-and-web-design`,
  },
  {
    id: "amplify",
    number: "03",
    name: "Amplify",
    category: "AI marketing and growth",
    tagline: "Growth that compounds.",
    description:
      "AI content engines, targeted campaigns and data-driven funnels that put your brand in front of the right buyers and turn reach into revenue.",
    tags: ["AI content engines", "Performance campaigns", "Revenue funnels"],
    href: `${SITE.originalUrl}/ai-marketing`,
  },
  {
    id: "build",
    number: "04",
    name: "Build",
    category: "Custom AI products and systems",
    tagline: "Your own AI, built on your data.",
    description:
      "Custom AI platforms, intelligent dashboards and AI-native products engineered around your data, giving you an edge competitors can't copy.",
    tags: ["Custom AI platforms", "Intelligent dashboards", "AI strategy"],
    href: `${SITE.originalUrl}/custom-ai-products`,
  },
];

const GLOW =
  "pointer-events-none absolute -top-1/3 -right-1/4 size-[560px] rounded-full bg-[radial-gradient(circle,rgba(210,52,52,0.28),transparent_65%)] transition-opacity duration-700";

const TAG_DESKTOP =
  "rounded-full bg-ink/[0.05] px-3.5 py-1.5 text-[13px] font-medium text-ink/[0.82] shadow-[0_1px_2px_rgba(23,20,15,0.04)]";
const TAG_MOBILE =
  "rounded-full bg-ink/[0.05] px-3 py-1.5 text-[12px] font-medium text-ink/[0.82] shadow-[0_1px_2px_rgba(23,20,15,0.04)]";

const CARD_ACTIVE =
  "bg-white shadow-[0_1px_2px_rgba(23,20,15,0.05),0_12px_32px_-16px_rgba(23,20,15,0.18)]";
const CARD_IDLE =
  "bg-ink/[0.02] shadow-[0_1px_2px_rgba(23,20,15,0.04)] hover:bg-ink/[0.04]";

function useRevealOnScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(raf);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, revealed };
}

export default function ServicesSection() {
  const { ref, revealed } = useRevealOnScroll<HTMLElement>();
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0);

  return (
    <section
      id="services"
      ref={ref}
      data-revealed={revealed}
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden bg-sand px-5 pt-16 pb-28 font-sans sm:px-8 md:pb-40"
    >
      {/* faint dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(23,20,15,0.09)_1px,transparent_1px)] [background-size:22px_22px] opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000,transparent)]"
      />

      <div className="relative mx-auto max-w-[1400px]">
        {/* Heading */}
        <div className="grid items-end gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="reveal-line h-px w-12 origin-left bg-brand"
              />
              <p className="reveal-fade font-mono text-[12px] tracking-[0.32em] text-ink/70 uppercase">
                What we build
              </p>
            </div>
            <h2
              id="services-heading"
              className="mt-8 text-[clamp(40px,5.6vw,88px)] leading-[1.08] font-bold tracking-[-0.04em] text-ink"
            >
              <span className="reveal-mask">
                <span className="reveal-word">Four</span>
              </span>{" "}
              <span className="reveal-mask">
                <span
                  className="reveal-word"
                  style={{ transitionDelay: "70ms" }}
                >
                  practices.
                </span>
              </span>{" "}
              <span className="-mt-[0.1em] block">
                <span className="reveal-mask">
                  <span
                    className="reveal-word red-text font-serif text-[1.06em] font-normal tracking-[-0.015em] italic"
                    style={{ transitionDelay: "140ms" }}
                  >
                    One
                  </span>
                </span>{" "}
                <span className="reveal-mask">
                  <span
                    className="reveal-word red-text font-serif text-[1.06em] font-normal tracking-[-0.015em] italic"
                    style={{ transitionDelay: "210ms" }}
                  >
                    studio.
                  </span>
                </span>
              </span>
            </h2>
          </div>
        </div>

        {/* Cards */}
        <div className="reveal-cards mt-14 md:mt-20">
          {/* ---------- Desktop: expanding cards ---------- */}
          <div className="hidden h-[560px] flex-row gap-3 lg:flex">
            {PRACTICES.map((practice, index) => {
              const isActive = active === index;
              return (
                <div
                  key={practice.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  aria-label={`${practice.name}: ${practice.category}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setActive(index);
                    }
                  }}
                  style={{ flexGrow: isActive ? 4.4 : 1 }}
                  className={`group relative min-w-0 basis-0 cursor-pointer overflow-hidden rounded-[28px] outline-none transition-[flex-grow,background-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-brand ${
                    isActive ? CARD_ACTIVE : CARD_IDLE
                  }`}
                >
                  {/* red corner glow */}
                  <span
                    aria-hidden="true"
                    className={`${GLOW} ${isActive ? "opacity-100" : "opacity-0"}`}
                  />

                  {/* Collapsed rail */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 flex flex-col items-center justify-between py-8 transition-opacity duration-300 ${
                      isActive ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <span className="font-mono text-[12px] tracking-[0.2em] text-ink/55">
                      {practice.number}
                    </span>
                    <span
                      className="rotate-180 text-[clamp(44px,4.4vw,68px)] leading-none font-bold tracking-[-0.03em] whitespace-nowrap text-ink/55 transition-colors duration-500 group-hover:text-ink/80"
                      style={{ writingMode: "vertical-rl" }}
                    >
                      {practice.name}
                    </span>
                    <span className="size-1.5 rounded-full bg-ink/25 transition-colors duration-500 group-hover:bg-brand" />
                  </div>

                  {/* Expanded panel */}
                  <div
                    inert={!isActive}
                    className={`absolute inset-y-0 left-0 flex w-[clamp(500px,50vw,760px)] flex-col justify-between p-10 transition-all duration-500 ${
                      isActive
                        ? "translate-y-0 opacity-100 delay-200"
                        : "pointer-events-none translate-y-3 opacity-0"
                    }`}
                  >
                    <div className="flex items-center gap-4 font-mono text-[12px] tracking-[0.24em] text-ink/70 uppercase">
                      <span className="text-brand">{practice.number}</span>
                      <span className="h-px w-8 bg-ink/20" />
                      {practice.category}
                    </div>

                    <div>
                      <p className="red-text pb-[0.08em] text-[clamp(72px,8.4vw,136px)] leading-[0.9] font-bold tracking-[-0.055em]">
                        {practice.name}
                      </p>
                      <p className="mt-6 text-[clamp(26px,2.4vw,38px)] leading-[1.1] font-bold tracking-[-0.03em] text-ink">
                        {practice.tagline}
                      </p>
                      <p className="mt-4 max-w-[500px] text-[17px] leading-[1.6] font-medium text-ink/70">
                        {practice.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <ul className="flex flex-wrap gap-2">
                        {practice.tags.map((tag) => (
                          <li key={tag} className={TAG_DESKTOP}>
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center gap-6">
                        <a
                          href={practice.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isActive ? 0 : -1}
                          className="text-[15px] font-bold text-ink/70 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink"
                        >
                          Learn more
                          <span className="sr-only">
                            {" "}
                            about {practice.category}
                          </span>
                        </a>
                        <a
                          href={SITE.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isActive ? 0 : -1}
                          className="group/link inline-flex items-center gap-2 text-[15px] font-bold text-ink"
                        >
                          Start a project
                          <span className="grid size-8 place-items-center rounded-full bg-brand text-white transition-transform duration-500 group-hover/link:-rotate-45">
                            <ArrowIcon className="h-4 w-4" />
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ---------- Mobile / tablet: accordion ---------- */}
          <div className="flex flex-col gap-3 lg:hidden">
            {PRACTICES.map((practice, index) => {
              const isOpen = openMobile === index;
              return (
                <div
                  key={practice.id}
                  className={`relative overflow-hidden rounded-[28px] transition-[background-color,box-shadow] duration-500 ${
                    isOpen ? CARD_ACTIVE : CARD_IDLE
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`${GLOW} ${isOpen ? "opacity-100" : "opacity-0"}`}
                  />

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`practice-panel-${practice.id}`}
                    onClick={() =>
                      setOpenMobile(isOpen ? null : index)
                    }
                    className="relative flex w-full items-center justify-between gap-4 p-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[12px] tracking-[0.2em] text-brand">
                        {practice.number}
                      </span>
                      <span
                        className={`text-[clamp(30px,8vw,44px)] leading-none font-bold tracking-[-0.04em] ${
                          isOpen ? "red-text" : "text-ink/70"
                        }`}
                      >
                        {practice.name}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid size-9 shrink-0 place-items-center rounded-full ring-1 transition-all duration-500 ${
                        isOpen
                          ? "rotate-45 bg-brand text-white ring-brand"
                          : "text-ink ring-ink/15"
                      }`}
                    >
                      <span className="text-[20px] leading-none">+</span>
                    </span>
                  </button>

                  <div
                    id={`practice-panel-${practice.id}`}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        inert={!isOpen}
                        className={`relative px-6 pb-7 transition-opacity duration-300 ${
                          isOpen ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <p className="font-mono text-[11px] tracking-[0.22em] text-ink/60 uppercase">
                          {practice.category}
                        </p>
                        <p className="mt-3 text-[24px] leading-[1.15] font-bold tracking-[-0.025em] text-ink">
                          {practice.tagline}
                        </p>
                        <p className="mt-3 text-[15px] leading-[1.6] font-medium text-ink/70">
                          {practice.description}
                        </p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {practice.tags.map((tag) => (
                            <li key={tag} className={TAG_MOBILE}>
                              {tag}
                            </li>
                          ))}
                        </ul>
                        <a
                          href={practice.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isOpen ? 0 : -1}
                          className="mt-5 inline-block text-[14px] font-bold text-ink underline decoration-brand underline-offset-4"
                        >
                          Learn more
                          <span className="sr-only">
                            {" "}
                            about {practice.category}
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
