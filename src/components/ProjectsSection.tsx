import { ProjectImageCarousel } from "@/components/ProjectImageCarousel";
import type { PortfolioLocaleContent } from "@/data/portfolio";

function ProjectDetail({
  heading,
  children,
  color,
}: {
  heading: string;
  children: string;
  color: "violet" | "sky";
}) {
  const headingColor =
    color === "violet" ? "text-[#5A45C7]" : "text-[#75B6FE]";

  return (
    <div>
      <h4 className={`text-sm font-extrabold uppercase ${headingColor}`}>
        {heading}
      </h4>
      <p className="text-justify text-sm leading-[1.15] text-zinc-300">
        {children}
      </p>
    </div>
  );
}

function GithubIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.71.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function FolderIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-5 w-5 text-[#5A45C7] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path d="M3.5 6.5h6l2 2H20a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 6.5Z" />
    </svg>
  );
}

function ArrowUpRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-4 w-4 text-zinc-400 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export function ProjectsSection({ content }: { content: PortfolioLocaleContent }) {
  const { copy, moreProjects, projects, sectionIds, socialLinks } = content;

  return (
    <section
      aria-labelledby="projects-title"
      className="mx-auto mt-16 w-full max-w-225 pb-16 sm:mt-20"
      id={sectionIds.projects}
    >
      <header className="max-w-107.5">
        <h2
          className="text-4xl font-extrabold tracking-tight sm:text-5xl"
          id="projects-title"
        >
          {copy.projects.headingPrefix}{" "}
          <span className="text-[#5A45C7]">{copy.projects.headingAccent}</span>
        </h2>
        <p className="mt-4 text-justify text-base leading-[1.15] text-zinc-300">
          {copy.projects.introduction}
        </p>
      </header>

      {projects.map((project, index) => (
        <article
          className={`project-feature-card mt-8 grid items-center gap-8 rounded-3xl border border-[#75B6FE]/15 bg-[#151F2F] p-5 sm:p-8 md:gap-10 ${
            index === 1
              ? "md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
              : "md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
          }`}
          key={project.id}
        >
          <div className={index === 1 ? "md:order-2" : ""}>
            <ProjectImageCarousel
              copy={copy.projectCarousel}
              images={project.images}
              projectName={project.name}
            />
          </div>

          <div className={index === 1 ? "md:order-1" : ""}>
            <h3 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
              {project.name}
            </h3>
            <p className="mt-3 text-sm leading-[1.15] text-zinc-300 sm:text-base">
              {project.summary}
            </p>

            <div className="mt-7 space-y-4">
              <ProjectDetail color="violet" heading={copy.projects.problem}>
                {project.problem}
              </ProjectDetail>
              <ProjectDetail color="sky" heading={copy.projects.solution}>
                {project.solution}
              </ProjectDetail>
              <ProjectDetail color="violet" heading={copy.projects.challenge}>
                {project.challenge}
              </ProjectDetail>
            </div>

            <ul
              aria-label={copy.projects.technologies}
              className="mt-7 flex flex-wrap gap-2"
            >
              {project.technologies.map((technology) => (
                <li
                  className="project-technology-tag rounded-full bg-[#223859] px-4 py-2 text-sm text-white"
                  key={technology}
                >
                  {technology}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                aria-label={`${copy.projects.viewCodeAriaPrefix}${project.name}${copy.projects.viewCodeAriaSuffix}`}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#4B84C4] px-5 text-sm font-semibold text-white transition-all duration-200 ease-out hover:scale-105 hover:brightness-105 hover:bg-[#548FCB] hover:shadow-[0_6px_16px_rgba(75,132,196,0.28),0_0_8px_rgba(117,182,254,0.16)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE]"
                href={project.url}
                rel="noreferrer"
                target="_blank"
              >
                {copy.projects.viewCode}
                <GithubIcon />
              </a>
            </div>
          </div>
        </article>
      ))}

      <section
        aria-labelledby="more-projects-title"
        className="mt-16 border-t border-white/10 pt-10"
      >
        <h3
          className="text-xl font-extrabold tracking-tight sm:text-2xl"
          id="more-projects-title"
        >
          {copy.projects.moreHeading}
        </h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {moreProjects.map((moreProject) => (
            <a
              aria-label={`${copy.projects.projectLinkAriaPrefix}${moreProject.name}${copy.projects.projectLinkAriaSuffix}`}
              className="group flex h-full cursor-pointer flex-col rounded-2xl border border-[#75B6FE]/25 bg-[#151F2F] p-5 transition-[transform,border-color,box-shadow,background-color] duration-300 ease-out hover:border-[#5A45C7]/70 hover:bg-[#19263A] hover:shadow-[0_12px_30px_rgba(90,69,199,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75B6FE] motion-safe:hover:-translate-y-1 motion-reduce:transition-none"
              href={moreProject.url}
              key={moreProject.id}
              rel="noreferrer"
              target="_blank"
            >
              <div className="flex items-center justify-between">
                <FolderIcon className="transition-colors duration-300 group-hover:text-[#75B6FE]" />
                <ArrowUpRightIcon className="transition-[color,transform] duration-300 group-hover:text-[#75B6FE] motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </div>
              <h4 className="mt-4 text-base font-bold text-white transition-colors group-hover:text-[#75B6FE]">
                {moreProject.name}
              </h4>
              <p className="mt-2 text-sm leading-snug text-zinc-300">
                {moreProject.summary}
              </p>
              <ul
                aria-label={`Tecnologías de ${moreProject.name}`}
                className="mt-auto flex flex-wrap gap-2 pt-4"
              >
                {moreProject.technologies.map((technology) => (
                  <li
                    className="project-technology-tag rounded-full bg-[#223859] px-3 py-1 text-xs text-white"
                    key={technology}
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </a>
          ))}
        </div>
      </section>

      <div className="mt-8 flex justify-center">
        <a
          aria-label={copy.projects.moreProjectsAria}
          className="more-projects-link group inline-flex min-h-12 items-center gap-3 rounded-full border border-[#75B6FE]/25 bg-[linear-gradient(110deg,rgba(90,69,199,0.12),rgba(21,31,47,0.96)_55%,rgba(117,182,254,0.08))] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(5,6,9,0.2)] transition-[transform,border-color,box-shadow] duration-300 hover:border-[#5A45C7]/70 hover:shadow-[0_10px_28px_rgba(90,69,199,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75B6FE] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none"
          href={`${socialLinks.github.href}?tab=repositories`}
          rel="noreferrer"
          target="_blank"
        >
          <GithubIcon />
          <span>{copy.projects.moreProjectsButton}</span>
          <ArrowUpRightIcon className="transition-[color,transform] group-hover:text-[#75B6FE] motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </a>
      </div>
    </section>
  );
}
