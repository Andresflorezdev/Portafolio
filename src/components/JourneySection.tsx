import type { TimelineEntryData } from "@/data/portfolio";
import type { PortfolioLocaleContent } from "@/data/portfolio";

function TimelineEntry({ entry }: { entry: TimelineEntryData }) {
  return (
    <li className="relative grid grid-cols-[16px_minmax(0,1fr)] gap-4">
      <span
        aria-hidden="true"
        className="relative z-10 mt-1.5 h-4 w-4 rounded-full bg-[#75B6FE] ring-4 ring-[#0F0E17]"
      />
      <article className="min-w-0 pb-2">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#5A45C7]">
            {entry.category}
          </p>
          <p className="whitespace-nowrap text-xs font-semibold uppercase text-[#75B6FE]">
            {entry.fromMonth} {entry.fromYear} – {entry.toMonth} {entry.toYear}
          </p>
        </div>
        <h4 className="mt-1 text-base font-extrabold leading-tight text-white sm:text-lg">
          {entry.title}
        </h4>
        <p className="mt-1 text-xs leading-normal text-zinc-200 sm:text-sm">
          {entry.organization}
        </p>
        {entry.description && (
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
            {entry.description}
          </p>
        )}
      </article>
    </li>
  );
}

export function JourneySection({ content }: { content: PortfolioLocaleContent }) {
  const { copy, personalDetails, profile, sectionIds, timeline } = content;

  return (
    <section
      aria-labelledby="journey-title"
      className="journey-card mx-auto mt-16 grid w-full max-w-225 gap-10 rounded-4xl bg-[#151F2F] px-6 py-10 sm:mt-20 sm:px-10 sm:py-12 md:grid-cols-[0.85fr_1.15fr] md:gap-12"
      id={sectionIds.about}
    >
      <div>
        <p className="text-sm font-extrabold uppercase tracking-wide text-[#75B6FE]">
          {copy.journey.eyebrow}
        </p>
        <h2
          className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl"
          id="journey-title"
        >
          {copy.journey.titlePrefix}{" "}
          <span className="text-[#5A45C7]">{copy.journey.titleAccent}</span>
        </h2>

        <div className="mt-12 space-y-4 text-justify text-sm leading-tight text-zinc-100 sm:text-base">
          {profile.biography.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="mt-9">
          {personalDetails.map((detail) => (
            <div
              className="grid grid-cols-[100px_minmax(0,1fr)] gap-3 border-b border-zinc-500/70 py-2.5 text-sm sm:grid-cols-[112px_minmax(0,1fr)]"
              key={detail.label}
            >
              <dt className="text-zinc-100">{detail.label}</dt>
              <dd className="text-zinc-100">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="md:pt-24">
        <section aria-labelledby="timeline-title">
          <h3
            className="mb-6 text-sm font-extrabold uppercase tracking-wide text-[#75B6FE]"
            id="timeline-title"
          >
            {copy.journey.timeline}
          </h3>
          <ol className="relative space-y-8 before:absolute before:bottom-4 before:left-1.75 before:top-2 before:w-0.5 before:bg-[#5A45C7] before:content-['']">
            {timeline.map((entry) => (
              <TimelineEntry entry={entry} key={`${entry.title}-${entry.fromYear}`} />
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}
