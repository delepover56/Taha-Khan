import { useEffect } from "react";
import ContactForm from "@/components/contact/ContactForm";
import DividedColumns from "@/components/DividedColumns";
import PageIntro from "@/components/layout/PageIntro";
import { SpotlightCard } from "@/components/reactbits";
import { useAppLoader } from "@/context/loaderContext";
import contactData from "@/data/contactData.json";

const { intro, quickContactCards, formIntro, detailCards, ctaStrip } = contactData;

const Title = intro.titleSegments.map(({ text, highlight }) => (
  <span key={text} className={highlight ? "text-cyan" : undefined}>
    {text}
  </span>
));

const QuickContact = ({ title, text, href, linkLabel, external }) => (
  <li className="py-4 first:pt-0 last:pb-0">
    <h3 className="title-md">{title}</h3>
    <p className="copy mt-1">{text}</p>
    {href ? (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="text-link"
      >
        {linkLabel}
      </a>
    ) : null}
  </li>
);

const Contact = () => {
  const { markRouteReady } = useAppLoader();

  useEffect(() => {
    markRouteReady();
  }, [markRouteReady]);

  return (
    <section aria-labelledby="contact-heading" className="flex flex-col gap-5">
      <PageIntro id="contact-heading" title={Title}>
        <p className="copy">{intro.summary}</p>
        <p className="mt-3 text-[0.9375rem] font-medium text-ink">{intro.availability}</p>
      </PageIntro>

      <div className="grid items-start gap-6 min-[1280px]:grid-cols-[7fr_5fr] min-[1280px]:gap-8">
        <SpotlightCard as="section" aria-labelledby="form-heading" className="rounded-panel p-5 md:p-8">
          <h2 id="form-heading" className="title-lg text-[1.625rem]">
            {formIntro.title}
          </h2>
          <p className="copy mb-6 mt-2">{formIntro.summary}</p>
          <ContactForm />
        </SpotlightCard>

        <ul aria-label="Quick contact links" className="divide-y divide-line px-1 min-[1280px]:pt-2">
          {quickContactCards.map((item) => (
            <QuickContact key={item.title} {...item} />
          ))}
        </ul>
      </div>

      <section aria-label="Contact expectations" className="spot panel mt-2 p-5 md:p-8">
        <DividedColumns items={detailCards} />
        <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 min-[1280px]:flex-row min-[1280px]:items-center min-[1280px]:justify-between min-[1280px]:gap-8">
          <div>
            <h2 className="title-md">{ctaStrip.eyebrow}</h2>
            <p className="copy mt-1">{ctaStrip.text}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href={ctaStrip.email.href} className="btn btn-solid">
              {ctaStrip.email.label}
            </a>
            {ctaStrip.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-quiet"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default Contact;
