// The opening of every page except the homepage: a big title with the summary beside it.
const PageIntro = ({ id, title, children }) => (
  <header className="grid gap-4 px-1 pb-2 pt-4 lg:pt-6 min-[1280px]:grid-cols-[7fr_5fr] min-[1280px]:items-end min-[1280px]:gap-10 lg:pb-4">
    <h1 id={id} className="title-xl">
      {title}
    </h1>
    <div>{children}</div>
  </header>
);

export default PageIntro;
