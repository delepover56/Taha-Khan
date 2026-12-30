// Shared helpers for reading src/data/projectsData.json.

const withWidth = (src, width) => src.replace(/\.webp$/, `-${width}.webp`);

// The build also uses these, to preload the first big image of each page.
export const LEAD_IMAGE_SIZES = {
  home: "(min-width: 1280px) 520px, (min-width: 533px) 416px, 78vw",
  portfolio: "(min-width: 768px) 560px, 92vw",
};

export const projectImage = (project) => ({
  src: withWidth(project.image, 960),
  srcSet: `${withWidth(project.image, 480)} 480w, ${withWidth(project.image, 960)} 960w`,
  width: 960,
  height: 600,
});

export const getProjectLinks = (value) =>
  (Array.isArray(value) ? value : [value]).filter(
    (link) => typeof link === "string" && /^https?:\/\//i.test(link.trim())
  );

// The first sentence of the description says what the project is.
export const getProjectSummary = ({ description = "" }) => {
  const end = description.indexOf(". ");
  return end === -1 ? description : description.slice(0, end + 1);
};
