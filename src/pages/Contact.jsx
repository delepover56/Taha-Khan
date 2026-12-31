import { useEffect } from "react";
import ContactIcon from "@/assets/icons/ContactIcon";
import ProfileIcon from "@/assets/icons/ProfileIcon";
import ContactForm from "@/components/contact/ContactForm";
import PageIntro from "@/components/layout/PageIntro";
import { SpotlightCard } from "@/components/reactbits";
import { useAppLoader } from "@/context/loaderContext";
import contactData from "@/data/contactData.json";
import { cx } from "@/lib/cx";

const { intro, quickContactCards, formIntro, detailCards } = contactData;
const title = intro.titleSegments.map(({ text }) => text).join("");
const BRAND_ICONS = ["whatsapp", "linkedin"];

const IconTile = ({ name }) => {
  const Icon = BRAND_ICONS.includes(name) ? ProfileIcon : ContactIcon;

  return (
    <span aria-hidden="true" className="icon-tile">
      <Icon name={name} />
    </span>
  );
};

const InfoCard = ({ title, text, href, linkLabel, external, iconKey, className }) => (
  <SpotlightCard as="li" className={cx("flex gap-4 p-5", href && "contact-card", className)}>
    <IconTile name={iconKey} />
    <div className="flex min-w-0 flex-1 flex-col">
      <h3 className="title-md">{title}</h3>
      <p className="copy mt-1">{text}</p>
      {href ? (
        // Stretched over the card, so a click anywhere follows the link.
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="text-link self-start after:absolute after:inset-0 after:rounded-card"
        >
          {linkLabel}
        </a>
      ) : null}
    </div>
  </SpotlightCard>
);

const Contact = () => {
  const { markRouteReady } = useAppLoader();

  useEffect(() => {
    markRouteReady();
  }, [markRouteReady]);

  return (
    <section aria-labelledby="contact-heading" className="flex flex-col gap-4">
      <PageIntro id="contact-heading" title={title}>
        <p className="copy">{intro.summary}</p>
        <p className="mt-3 text-[0.9375rem] font-medium text-ink">{intro.availability}</p>
      </PageIntro>

      <div className="grid gap-4 min-[1280px]:grid-cols-[3fr_2fr]">
        <SpotlightCard as="section" aria-labelledby="form-heading" className="flex flex-col rounded-panel p-5 md:p-8">
          <h2 id="form-heading" className="title-lg text-[1.625rem]">
            {formIntro.title}
          </h2>
          <p className="copy mb-6 mt-2">{formIntro.summary}</p>
          <ContactForm />
        </SpotlightCard>

        <ul
          aria-label="Quick contact links"
          className="grid gap-3 md:grid-cols-3 min-[1280px]:auto-rows-fr min-[1280px]:grid-cols-1 min-[1280px]:gap-4"
        >
          {quickContactCards.map((item) => (
            <InfoCard
              key={item.title}
              {...item}
              className="md:max-[1279px]:flex-col min-[1280px]:items-center"
            />
          ))}
        </ul>
      </div>

      <ul aria-label="What to expect" className="grid gap-3 md:grid-cols-3 min-[1280px]:gap-4">
        {detailCards.map((item) => (
          <InfoCard key={item.title} {...item} className="md:flex-col" />
        ))}
      </ul>
    </section>
  );
};

export default Contact;
