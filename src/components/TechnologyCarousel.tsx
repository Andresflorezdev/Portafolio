import Image from "next/image";
import type { PortfolioLocaleContent } from "@/data/portfolio";

function TechnologyItems({
  technologies,
}: {
  technologies: PortfolioLocaleContent["technologies"];
}) {
  return technologies.map((technology) => (
    <li className="technology-carousel__item" key={technology.name}>
      {technology.image === "github.png" ? (
        <svg
          aria-hidden="true"
          className="technology-carousel__icon"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.71.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      ) : (
        <Image
          alt=""
          aria-hidden="true"
          className={`technology-carousel__icon${technology.invert ? " technology-carousel__icon--inverted" : ""}`}
          height={34}
          src={`/images/tecnologias/${technology.image}`}
          width={34}
        />
      )}
      <span>{technology.name}</span>
    </li>
  ));
}

export function TechnologyCarousel({
  content,
}: {
  content: PortfolioLocaleContent;
}) {
  const { copy, sectionIds, technologies } = content;

  return (
    <section
      aria-labelledby="technology-carousel-title"
      className="technology-carousel"
      id={sectionIds.technologies}
    >
      <h2 className="sr-only" id="technology-carousel-title">
        {copy.technologies.heading}
      </h2>
      <div
        aria-label={copy.technologies.pause}
        className="technology-carousel__viewport"
        role="region"
        tabIndex={0}
      >
        <div aria-hidden="true" className="technology-carousel__track">
          <ul className="technology-carousel__group">
            <TechnologyItems technologies={technologies} />
          </ul>
          <ul
            className="technology-carousel__group technology-carousel__group--duplicate"
          >
            <TechnologyItems technologies={technologies} />
          </ul>
        </div>
      </div>
      <ul className="sr-only" aria-label={copy.technologies.list}>
        {technologies.map((technology) => (
          <li key={technology.name}>{technology.name}</li>
        ))}
      </ul>
    </section>
  );
}
