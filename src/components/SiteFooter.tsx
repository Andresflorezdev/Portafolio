import type { PortfolioLocaleContent } from "@/data/portfolio";

export function SiteFooter({ content }: { content: PortfolioLocaleContent }) {
  const { contactInfo, copy, profile, siteNavigation, socialLinks } = content;

  return (
    <footer className="site-footer-panel relative left-1/2 mt-16 w-screen -translate-x-1/2 overflow-hidden border-t border-black bg-[#080B14] px-4 py-12 text-white sm:px-8 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-32 h-96 w-96 rounded-full bg-[#4935A8]/20 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-225">
        <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#75B6FE]">
              {copy.footer.prompt}
            </p>
            <h2 className="mt-4 max-w-150 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              {copy.footer.headingPrefix}{" "}
              <span className="text-[#75B6FE]">{copy.footer.headingAccent}</span>
            </h2>
            <p className="mt-4 max-w-120 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {contactInfo.footerMessage}
            </p>
            <a
              className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#4935A8] px-6 text-sm font-bold text-white transition-all duration-200 hover:scale-105 hover:brightness-105 hover:bg-[#5845AA] hover:shadow-[0_6px_16px_rgba(90,69,199,0.28),0_0_8px_rgba(90,69,199,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75B6FE]"
              href={`mailto:${contactInfo.email}`}
            >
              {copy.footer.writeMe}
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 md:justify-self-end">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                {copy.footer.explore}
              </h3>
              <ul className="mt-4 space-y-3">
                {siteNavigation.footer.map((item) => (
                  <li key={item.label}>
                    <a
                      className="site-footer-link text-sm font-semibold text-zinc-200 transition-colors hover:text-[#75B6FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE]"
                      href={item.href}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                {copy.footer.connect}
              </h3>
              <ul className="mt-4 space-y-3">
                {Object.values(socialLinks).map((item) => (
                  <li key={item.label}>
                    <a
                      className="site-footer-link text-sm font-semibold text-zinc-200 transition-colors hover:text-[#75B6FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE]"
                      href={item.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    className="site-footer-link text-sm font-semibold text-zinc-200 transition-colors hover:text-[#75B6FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE]"
                    href={siteNavigation.home}
                  >
                    {copy.footer.backToHome}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {profile.shortName} · {profile.location}</p>
          <a
            className="site-footer-link w-fit transition-colors hover:text-[#75B6FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE]"
            href={siteNavigation.home}
          >
            {profile.brand}
          </a>
        </div>
      </div>
    </footer>
  );
}
