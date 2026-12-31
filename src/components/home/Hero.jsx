import { Fragment } from "react";
import { Link } from "react-router";
import { preloadPage } from "@/components/layout/menuItems";
import aboutData from "@/data/aboutData.json";
import projects from "@/data/projectsData.json";
import { LEAD_IMAGE_SIZES, projectImage } from "@/lib/projects";

const { hero } = aboutData;

const byName = (name) => projects.find((project) => project.name === name);

const SIDE_SIZES = "(min-width: 1280px) 380px, (min-width: 525px) 336px, 64vw";
const SCREENS = [
  { place: "left", depth: 9, sizes: SIDE_SIZES, project: byName("Chic Lighting") },
  { place: "right", depth: 13, sizes: SIDE_SIZES, project: byName("Endless Blue Villa") },
  { place: "lead", depth: 24, sizes: LEAD_IMAGE_SIZES.home, project: byName("Nexora") },
];

export const Segments = ({ segments }) =>
  segments.map(({ text, highlight }, index) =>
    highlight ? (
      <span key={index} className="font-medium text-ink">
        {text}
      </span>
    ) : (
      <Fragment key={index}>{text}</Fragment>
    )
  );

const Hero = () => (
  <section aria-labelledby="about-heading" className="hero lean spot panel">
    <div aria-hidden="true" className="hero__light" />

    <h1 id="about-heading" className="hero__title">
      <span className="hero__hello">{hero.namePrefix}</span>
      <span className="hero__name">{hero.name}</span>
    </h1>

    <div className="hero__copy">
      <p className="copy text-ink/85">
        <Segments segments={hero.introParagraphs[0]} />
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to={hero.ctaPath}
          onPointerEnter={() => preloadPage(hero.ctaPath)}
          className="btn btn-solid"
        >
          {hero.ctaLabel}
        </Link>
        <Link
          to="/contact"
          onPointerEnter={() => preloadPage("/contact")}
          className="btn btn-quiet"
        >
          Contact
        </Link>
      </div>
    </div>

    {/* The same projects are described in full further down the page. */}
    <div aria-hidden="true" className="hero__screens">
      {SCREENS.map(({ place, depth, sizes, project }) => (
        <div key={place} className={`hero__screen hero__screen--${place}`}>
          <div className="lean-layer h-full" style={{ "--depth": depth }}>
            <div className="hero__pose">
              <img
                {...projectImage(project)}
                alt=""
                sizes={sizes}
                fetchPriority={place === "lead" ? "high" : "low"}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Hero;
