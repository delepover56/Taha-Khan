// Title and summary on the left, the detail on the right. Stacks below 1280px.
const ResumeSection = ({ id, title, summary, children }) => (
  <section
    aria-labelledby={id}
    className="grid gap-5 border-t border-line pt-7 min-[1280px]:grid-cols-[4fr_8fr] min-[1280px]:gap-10 lg:pt-9"
  >
    <div>
      <h2 id={id} className="title-lg text-[1.625rem]">
        {title}
      </h2>
      <p className="copy mt-2">{summary}</p>
    </div>
    {children}
  </section>
);

export default ResumeSection;
