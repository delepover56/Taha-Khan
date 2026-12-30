// Decorative: the stack is written out in the project dialog.
const TechIcons = ({ icons = [] }) => (
  <span aria-hidden="true" className="flex shrink-0 gap-2">
    {icons.map((icon) => (
      <img key={icon} src={icon} alt="" width="20" height="20" loading="lazy" className="size-5 object-contain" />
    ))}
  </span>
);

export default TechIcons;
