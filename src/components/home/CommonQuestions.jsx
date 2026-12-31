import { Link } from "react-router";
import { preloadPage } from "@/components/layout/menuItems";
import { SpotlightCard } from "@/components/reactbits";

const CommonQuestions = ({ title, items }) => (
  <section aria-labelledby="questions-heading" className="mt-6 lg:mt-12">
    <h2 id="questions-heading" className="title-lg">
      {title}
    </h2>
    <div className="mt-5 grid gap-3 md:grid-cols-2 lg:mt-7 lg:gap-4">
      {items.map(({ question, answer, link }) => (
        <SpotlightCard
          key={question}
          className="flex flex-col items-start p-5 md:last:odd:col-span-2 lg:p-6"
        >
          <h3 className="title-md">{question}</h3>
          <p className="copy mt-2">{answer}</p>
          {link ? (
            <div className="mt-auto pt-2">
              <Link
                to={link.to}
                onPointerEnter={() => preloadPage(link.to)}
                className="text-link"
              >
                {link.label}
              </Link>
            </div>
          ) : null}
        </SpotlightCard>
      ))}
    </div>
  </section>
);

export default CommonQuestions;
