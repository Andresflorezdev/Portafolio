"use client";

import { CvActionButton } from "@/components/CvActionButton";
import { useEffect, useState } from "react";
import type { PortfolioLocaleContent } from "@/data/portfolio";

export function SiteNavigation({ content }: { content: PortfolioLocaleContent }) {
  const { contactInfo, profile, siteNavigation, copy } = content;
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isFixed, setIsFixed] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeHref, setActiveHref] = useState(siteNavigation.home);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 96) {
        setIsVisible(true);
        setIsFixed(currentScrollY > 1);
      } else {
        setIsFixed(true);
        if (currentScrollY < previousScrollY - 4) {
          setIsVisible(true);
        } else if (currentScrollY > previousScrollY + 4) {
          setIsVisible(false);
          setIsOpen(false);
        }
      }

      setShowBackToTop(currentScrollY > 420);
      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateActiveLink = () => {
      const activationLine = window.innerHeight * 0.35;
      let nextActiveHref = siteNavigation.home;
      let activeSectionTop = Number.NEGATIVE_INFINITY;

      for (const item of siteNavigation.header) {
        const sectionId = item.href.startsWith("#") ? item.href.slice(1) : "";
        const section = sectionId ? document.getElementById(sectionId) : null;
        const sectionTop = section?.getBoundingClientRect().top;

        if (
          sectionTop !== undefined &&
          sectionTop <= activationLine &&
          sectionTop > activeSectionTop
        ) {
          nextActiveHref = item.href;
          activeSectionTop = sectionTop;
        }
      }

      setActiveHref((currentHref) =>
        currentHref === nextActiveHref ? currentHref : nextActiveHref,
      );
    };

    const frameId = window.requestAnimationFrame(updateActiveLink);
    window.addEventListener("scroll", updateActiveLink, { passive: true });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateActiveLink);
    };
  }, [siteNavigation.header, siteNavigation.home]);

  return (
    <>
      <div className="site-navigation-spacer relative z-30 mb-4 h-16 w-screen">
        <header
          className={`site-navigation-header ${isFixed ? "fixed" : "absolute"} top-0 left-0 flex w-full justify-center border-b border-black bg-[#151F2F] px-4 transition-transform duration-300 sm:px-8 ${
            isVisible ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <nav
            aria-label={copy.navigation.ariaLabel}
            className="relative mx-auto flex min-h-16 w-full max-w-225 items-center justify-between gap-2 py-2"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setIsOpen(false);
              }
            }}
          >
            <a
              aria-label={`${copy.navigation.homeLinkPrefix}${profile.brand}`}
              className="shrink-0 rounded-sm py-2.5 text-xl font-extrabold tracking-tight text-[#75B6FE] transition-colors hover:text-[#5A9DE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE]"
              href={siteNavigation.home}
              onClick={() => setIsOpen(false)}
            >
              {profile.brand}
            </a>

            <button
              aria-controls="primary-navigation"
              aria-expanded={isOpen}
              aria-label={isOpen ? copy.navigation.closeMenu : copy.navigation.openMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white transition-all duration-200 hover:text-[#75B6FE] hover:drop-shadow-[0_0_10px_rgba(117,182,254,0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE] md:hidden"
              onClick={() => setIsOpen((open) => !open)}
              type="button"
            >
              <svg
                aria-hidden="true"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path d="m6 6 12 12M18 6 6 18" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            <div
              className={`${isOpen ? "flex" : "hidden"} absolute -left-4 -right-4 top-full z-50 flex-col items-center gap-3 border-b border-black bg-[#151F2F] px-4 py-4 shadow-lg sm:-left-8 sm:-right-8 md:static md:flex md:flex-1 md:flex-row md:items-center md:justify-center md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
              id="primary-navigation"
            >
              <div className="flex w-full flex-col items-center gap-1 md:flex-1 md:flex-row md:justify-center md:gap-1">
                {siteNavigation.header.map((item) => (
                  <a
                    aria-current={activeHref === item.href ? "location" : undefined}
                    className="site-navigation-link inline-flex items-center rounded-sm px-3 py-2.5 text-sm font-bold text-white transition-colors duration-200 hover:text-[#75B6FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE] sm:px-4 sm:text-base"
                    href={item.href}
                    key={item.label}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <CvActionButton
                className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md bg-[#4B84C4] px-3 text-xs font-bold text-white transition-all duration-200 ease-out hover:scale-105 hover:brightness-105 hover:bg-[#548FCB] hover:shadow-[0_6px_16px_rgba(75,132,196,0.28),0_0_8px_rgba(117,182,254,0.16)] active:scale-95 [&_svg]:h-4 [&_svg]:w-4"
                copy={copy.cvDialog}
                cv={contactInfo.cv}
                label={copy.downloadCv}
              />
            </div>
          </nav>
        </header>
      </div>
      <a
        aria-label={copy.navigation.backToTop}
        className={`group fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-[#75B6FE]/35 bg-[#151F2F]/95 px-2.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(5,6,9,0.4)] backdrop-blur transition-[opacity,transform,visibility,border-color,box-shadow] duration-300 hover:border-[#75B6FE]/80 hover:shadow-[0_8px_28px_rgba(90,69,199,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75B6FE] sm:right-8 sm:bottom-8 sm:gap-3 sm:pl-3 sm:pr-4 ${
          showBackToTop
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-3 opacity-0"
        }`}
        href={siteNavigation.home}
        tabIndex={showBackToTop ? 0 : -1}
      >
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#4935A8] text-white transition-colors group-hover:bg-[#75B6FE] group-hover:text-[#0F0E17]">
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M12 19V5m-7 7 7-7 7 7" />
          </svg>
        </span>
        <span className="hidden sm:inline">{copy.navigation.backToTop}</span>
      </a>
    </>
  );
}
