import Image from "next/image";
import { sectionIds, technologies } from "@/data/portfolio";

function TechnologyItems() {
  return technologies.map((technology) => (
    <li className="technology-carousel__item" key={technology.name}>
      <Image
        alt=""
        aria-hidden="true"
        className={`technology-carousel__icon${technology.invert ? " technology-carousel__icon--inverted" : ""}`}
        height={34}
        src={`/images/tecnologias/${technology.image}`}
        width={34}
      />
      <span>{technology.name}</span>
    </li>
  ));
}

export function TechnologyCarousel() {
  return (
    <section
      aria-labelledby="technology-carousel-title"
      className="technology-carousel"
      id={sectionIds.technologies}
    >
      <h2 className="sr-only" id="technology-carousel-title">
        Tecnologías que utilizo
      </h2>
      <div
        aria-label="Carrusel de tecnologías. Enfoca el área para pausar."
        className="technology-carousel__viewport"
        role="region"
        tabIndex={0}
      >
        <div aria-hidden="true" className="technology-carousel__track">
          <ul className="technology-carousel__group">
            <TechnologyItems />
          </ul>
          <ul
            className="technology-carousel__group technology-carousel__group--duplicate"
          >
            <TechnologyItems />
          </ul>
        </div>
      </div>
      <ul className="sr-only" aria-label="Tecnologías incluidas">
        {technologies.map((technology) => (
          <li key={technology.name}>{technology.name}</li>
        ))}
      </ul>
    </section>
  );
}
