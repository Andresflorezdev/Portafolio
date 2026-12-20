import { CvActionButton } from "@/components/CvActionButton";
import type { PortfolioLocaleContent } from "@/data/portfolio";

const contactButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#4935A8] px-5 text-sm font-semibold text-white transition-all duration-200 ease-out hover:scale-105 hover:brightness-105 hover:bg-[#5845AA] hover:shadow-[0_6px_16px_rgba(90,69,199,0.28),0_0_8px_rgba(90,69,199,0.16)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75B6FE]";

function MailIcon() {
  return (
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
      <rect height="16" rx="2" width="20" x="2" y="4" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.71.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.9H4.98V9.42h2.95v9.48ZM6.45 8.12a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.47 10.78h-2.94v-4.61c0-1.1-.02-2.51-1.53-2.51-1.54 0-1.78 1.2-1.78 2.43v4.69H9.73V9.42h2.82v1.3h.04c.39-.74 1.35-1.52 2.78-1.52 2.98 0 3.55 1.96 3.55 4.51v5.19Z" />
    </svg>
  );
}

export function ContactSection({ content }: { content: PortfolioLocaleContent }) {
  const { contactInfo, copy, sectionIds, socialLinks } = content;

  return (
    <section
      aria-labelledby="contact-title"
      className="mt-10"
      id={sectionIds.contact}
    >
      <div className="contact-card flex min-h-90 flex-col items-center justify-between rounded-4xl bg-[#151F2F] px-6 py-10 text-center sm:min-h-97.5 sm:px-12">
        <div className="flex flex-col items-center">
          <svg
            aria-hidden="true"
            className="analytics-mark h-12 w-20 text-[#75B6FE]"
            fill="currentColor"
            viewBox="0 0 76 52"
          >
            <rect height="16" rx="5" width="10" x="2" y="34" />
            <rect height="40" rx="5" width="10" x="18" y="10" />
            <rect height="27" rx="5" width="10" x="34" y="23" />
            <rect height="50" rx="5" width="10" x="50" y="0" />
            <rect height="25" rx="5" width="10" x="66" y="25" />
          </svg>
          <h2
            className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"
            id="contact-title"
          >
            {contactInfo.heading}
          </h2>
          <p className="mt-4 w-full max-w-88 text-center text-sm leading-snug text-zinc-300 sm:max-w-100 sm:text-base md:max-w-136">
            {contactInfo.message}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#4935A8] px-7 text-base font-bold text-white shadow-[0_6px_18px_rgba(90,69,199,0.35),0_0_12px_rgba(90,69,199,0.2)] transition-all duration-200 ease-out hover:scale-105 hover:brightness-105 hover:bg-[#5845AA] hover:shadow-[0_8px_24px_rgba(90,69,199,0.58),0_0_16px_rgba(90,69,199,0.35)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75B6FE]"
              href={`mailto:${contactInfo.email}`}
            >
              <MailIcon />
              {copy.contact.writeMe}
            </a>
            <a
              className={contactButtonClass}
              href={socialLinks.linkedin.href}
              rel="noreferrer"
              target="_blank"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
            <a
              className={contactButtonClass}
              href={socialLinks.github.href}
              rel="noreferrer"
              target="_blank"
            >
              <GithubIcon />
              GitHub
            </a>
            <CvActionButton
              className={contactButtonClass}
              cv={contactInfo.cv}
              copy={copy.cvDialog}
              label={copy.downloadCv}
            />
          </div>
        </div>
        <p className="mt-10 text-sm text-zinc-300 sm:text-base">
          {contactInfo.email}
        </p>
      </div>
    </section>
  );
}
