import { useEffect } from "react";
import DividedColumns from "@/components/DividedColumns";
import CommonQuestions from "@/components/home/CommonQuestions";
import FeaturedStage from "@/components/home/FeaturedStage";
import Hero from "@/components/home/Hero";
import LitText from "@/components/home/LitText";
import TechStrip from "@/components/home/TechStrip";
import { SpotlightCard } from "@/components/reactbits";
import { useAppLoader } from "@/context/loaderContext";
import aboutData from "@/data/aboutData.json";
import { cx } from "@/lib/cx";
import "@/components/home/home.css";

const { hero, buildSection, growthSection, faqSection } = aboutData;
const experience = hero.introParagraphs[1].map((segment) => segment.text).join("");

const About = () => {
  const { markRouteReady } = useAppLoader();

  useEffect(() => {
    markRouteReady();
  }, [markRouteReady]);

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      <Hero />
      <TechStrip />
      <FeaturedStage />

      <section aria-labelledby="build-heading" className="mt-6 lg:mt-12">
        <div className="grid gap-4 lg:grid-cols-[5fr_7fr] lg:gap-4">
          <div>
            <h2 id="build-heading" className="title-lg">
              {buildSection.title}
            </h2>
            <p className="copy mt-3">{buildSection.summary}</p>
          </div>
          <LitText
            text={experience}
            className="text-base font-medium leading-relaxed lg:text-[1.0625rem]"
          />
        </div>

        <ul className="mt-6 grid gap-3 md:grid-cols-12 lg:mt-8 lg:gap-4">
          {buildSection.cards.map((card, index) => (
            <SpotlightCard
              key={card.title}
              as="li"
              className={cx(
                "flex flex-col p-5 lg:p-6",
                index % 2 === 0 ? "md:col-span-5" : "md:col-span-7"
              )}
            >
              <h3 className="title-md">{card.title}</h3>
              <p className="copy mt-2">{card.text}</p>
              <p className="mt-auto pt-4 text-sm font-medium text-cyan">{card.label}</p>
            </SpotlightCard>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="growth-heading"
        className="spot panel mt-3 p-5 md:p-8 lg:mt-6"
      >
        <h2 id="growth-heading" className="title-lg">
          {growthSection.title}
        </h2>
        <p className="copy mt-3 max-w-[62ch]">{growthSection.summary}</p>
        <DividedColumns items={growthSection.items} className="mt-5 md:mt-7" />
      </section>

      <CommonQuestions {...faqSection} />
    </div>
  );
};

export default About;
