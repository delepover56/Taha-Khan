import { Link } from "react-router";
import { preloadPage } from "@/components/layout/menuItems";

const CommonQuestions = ({ title, items }) => (
  <section aria-labelledby="questions-heading" className="mt-6 lg:mt-12">
    <h2 id="questions-heading" className="title-lg">
      {title}
    </h2>
    <div className="mt-5 grid gap-x-10 md:grid-cols-2 lg:mt-7">
      {items.map(({ question, answer, link }) => (
        <div key={question} className="border-t border-line py-5">
          <h3 className="title-md">{question}</h3>
          <p className="copy mt-2">{answer}</p>
          {link ? (
            <Link
              to={link.to}
              onPointerEnter={() => preloadPage(link.to)}
              className="text-link mt-1"
            >
              {link.label}
            </Link>
          ) : null}
        </div>
      ))}
    </div>
  </section>
);

export default CommonQuestions;
