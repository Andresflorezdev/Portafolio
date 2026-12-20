"use client";

import Image from "next/image";
import { useEffect, useSyncExternalStore } from "react";
import { TechnologyCarousel } from "@/components/TechnologyCarousel";
import { ProjectsSection } from "@/components/ProjectsSection";
import { JourneySection } from "@/components/JourneySection";
import { ContactSection } from "@/components/ContactSection";
import { SiteNavigation } from "@/components/SiteNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { CvActionButton } from "@/components/CvActionButton";
import {
  portfolioContent,
  type PortfolioLocale,
  type PortfolioLocaleContent,
} from "@/data/portfolio";

type Theme = "dark" | "light";

const localeListeners = new Set<() => void>();
const themeListeners = new Set<() => void>();

function getLocaleSnapshot(): PortfolioLocale {
  return window.localStorage.getItem("portfolio-locale") === "es" ? "es" : "en";
}

function getLocaleServerSnapshot(): PortfolioLocale {
  return "en";
}

function subscribeToLocale(listener: () => void) {
  localeListeners.add(listener);
  return () => {
    localeListeners.delete(listener);
  };
}

function setLocalePreference(locale: PortfolioLocale) {
  window.localStorage.setItem("portfolio-locale", locale);
  localeListeners.forEach((listener) => listener());
}

function getThemeSnapshot(): Theme {
  return window.localStorage.getItem("portfolio-theme") === "light"
    ? "light"
    : "dark";
}

function getThemeServerSnapshot(): Theme {
  return "dark";
}

function subscribeToTheme(listener: () => void) {
  themeListeners.add(listener);
  return () => {
    themeListeners.delete(listener);
  };
}

function setThemePreference(theme: Theme) {
  window.localStorage.setItem("portfolio-theme", theme);
  themeListeners.forEach((listener) => listener());
}

const highlightColorClasses = {
  white: "text-white",
  violet: "text-[#5A45C7]",
  sky: "text-[#75B6FE]",
};

function AnalyticsMark() {
  return (
    <svg
      aria-hidden="true"
      className="analytics-mark h-10 w-14 shrink-0 text-[#75B6FE]"
      fill="currentColor"
      viewBox="0 0 56 40"
    >
      <rect height="17" rx="4" width="8" x="1" y="22" />
      <rect height="27" rx="4" width="8" x="15" y="12" />
      <rect height="39" rx="4" width="8" x="29" y="0" />
      <rect height="23" rx="4" width="8" x="43" y="16" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.71.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.9H4.98V9.42h2.95v9.48ZM6.45 8.12a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.47 10.78h-2.94v-4.61c0-1.1-.02-2.51-1.53-2.51-1.54 0-1.78 1.2-1.78 2.43v4.69H9.73V9.42h2.82v1.3h.04c.39-.74 1.35-1.52 2.78-1.52 2.98 0 3.55 1.96 3.55 4.51v5.19Z" />
    </svg>
  );
}

function PreferenceControls({
  locale,
  theme,
  onLocaleChange,
  onThemeChange,
  copy,
}: {
  locale: PortfolioLocale;
  theme: Theme;
  onLocaleChange: (locale: PortfolioLocale) => void;
  onThemeChange: (theme: Theme) => void;
  copy: PortfolioLocaleContent["copy"]["preferences"];
}) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-3">
      <div
        aria-label={copy.languageLabel}
        className="preference-control-group"
        role="group"
      >
        <button
          aria-label={copy.selectSpanish}
          aria-pressed={locale === "es"}
          className="preference-control-button"
          onClick={() => onLocaleChange("es")}
          type="button"
        >
          ES
        </button>
        <button
          aria-label={copy.selectEnglish}
          aria-pressed={locale === "en"}
          className="preference-control-button"
          onClick={() => onLocaleChange("en")}
          type="button"
        >
          EN
        </button>
      </div>
      <div
        aria-label={copy.themeLabel}
        className="preference-control-group"
        role="group"
      >
        <button
          aria-label={copy.light}
          aria-pressed={theme === "light"}
          className="preference-control-button"
          onClick={() => onThemeChange("light")}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
          {copy.light}
        </button>
        <button
          aria-label={copy.dark}
          aria-pressed={theme === "dark"}
          className="preference-control-button"
          onClick={() => onThemeChange("dark")}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
          </svg>
          {copy.dark}
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const locale = useSyncExternalStore(
    subscribeToLocale,
    getLocaleSnapshot,
    getLocaleServerSnapshot,
  );
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );
  const content = portfolioContent[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.theme = theme;
    document.title = content.profile.siteTitle;
  }, [content.profile.siteTitle, locale, theme]);

  return (
    <main className="min-h-screen px-4 text-white sm:px-8">
      <div className="mx-auto flex min-h-screen w-full max-w-225 flex-col">
        <SiteNavigation content={content} />

        <section
          aria-labelledby="intro-title"
          className="grid flex-1 items-center gap-9 py-8 md:grid-cols-[minmax(0,1fr)_288px] md:gap-8 md:py-10"
          id={content.sectionIds.home}
        >
          <div className="order-0 col-span-full flex w-full -translate-y-10 flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold text-[#75B6FE] sm:text-sm">
              {content.copy.home.originStatement}
            </p>
            <PreferenceControls
              copy={content.copy.preferences}
              locale={locale}
              onLocaleChange={setLocalePreference}
              onThemeChange={setThemePreference}
              theme={theme}
            />
          </div>
          <div className="order-2 text-center md:order-1 md:text-left">
            <p className="hero-tagline mb-2 text-sm font-bold tracking-wide">
              {content.profile.tagline}
            </p>
            <div className="mb-3 flex items-center justify-center gap-4 md:justify-start">
              <h1
                className="text-4xl font-extrabold tracking-tight sm:text-[2.5rem]"
                id="intro-title"
              >
                {content.profile.displayName}
              </h1>
              <AnalyticsMark />
            </div>
            <p className="mx-auto mt-3 w-full max-w-116 text-base font-bold leading-snug text-white sm:text-lg md:mx-0">
              {content.profile.headline}
            </p>
            <p className="mt-2 text-sm font-bold text-[#75B6FE] sm:text-base">
              {content.profile.role}
            </p>
            <p className="mx-auto mt-2 w-full max-w-116 text-xs leading-relaxed text-zinc-300 sm:text-sm md:mx-0">
              {content.profile.introduction}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <a
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#4935A8] px-5 text-sm font-bold transition-all duration-200 ease-out hover:scale-105 hover:brightness-105 hover:bg-[#5845AA] hover:shadow-[0_6px_16px_rgba(90,69,199,0.28),0_0_8px_rgba(90,69,199,0.16)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5A45C7]"
                href={`#${content.sectionIds.projects}`}
              >
                {content.copy.home.viewProjects}
              </a>
              <CvActionButton
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#4B84C4] px-5 text-sm font-bold text-white transition-all duration-200 ease-out hover:scale-105 hover:brightness-105 hover:bg-[#548FCB] hover:shadow-[0_6px_16px_rgba(75,132,196,0.28),0_0_8px_rgba(117,182,254,0.16)] active:scale-95"
                copy={content.copy.cvDialog}
                cv={content.contactInfo.cv}
                label={content.copy.downloadCv}
              />
              <div
                aria-label={content.copy.home.socialLinks}
                className="flex items-center gap-4"
              >
                <a
                  aria-label={`${content.copy.home.githubPrefix}${content.profile.fullName}`}
                  className="rounded-md text-white transition-all duration-200 ease-out hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(117,182,254,0.8)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75B6FE]"
                  href={content.socialLinks.github.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  <GithubIcon />
                </a>
                <a
                  aria-label={`${content.copy.home.linkedinPrefix}${content.profile.fullName}`}
                  className="rounded-md text-white transition-all duration-200 ease-out hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(117,182,254,0.8)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75B6FE]"
                  href={content.socialLinks.linkedin.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  <LinkedInIcon />
                </a>
              </div>
            </div>
          </div>

          <div className="relative order-1 mx-auto aspect-3/4 w-44 overflow-hidden rounded-3xl bg-[#080b0c] sm:w-52 md:order-2 md:mx-0 md:w-64">
            <Image
              alt={content.profile.fullName}
              className="object-cover object-center"
              fill
              preload
              sizes="(min-width: 768px) 240px, (min-width: 640px) 208px, 176px"
              src="/images/foto-perfil.png"
            />
          </div>
        </section>

        <section
          aria-label={content.copy.home.professionalSummary}
          className="professional-highlights grid grid-cols-2 gap-0.5 overflow-hidden rounded-3xl border-2 border-black bg-black md:grid-cols-4"
        >
          {content.highlights.map((highlight) => (
            <article
              className="flex min-h-32 flex-col justify-center bg-[#151F2F] px-5 py-6 sm:px-8"
              key={highlight.value}
            >
              <h2 className={`text-2xl font-extrabold sm:text-3xl ${highlightColorClasses[highlight.valueTone]}`}>
                {highlight.value}
              </h2>
              <p className={`mt-1 text-xs font-semibold leading-tight sm:text-sm ${highlightColorClasses[highlight.descriptionTone]}`}>
                {highlight.description}
              </p>
            </article>
          ))}
        </section>
        <TechnologyCarousel content={content} />
        <ProjectsSection content={content} />
        <JourneySection content={content} />
        <ContactSection content={content} />
        <SiteFooter content={content} />
      </div>
    </main>
  );
}
