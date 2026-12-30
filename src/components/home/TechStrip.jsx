import tools from "@/data/tools.json";
import { useSeen } from "@/lib/useSeen";

const ToolList = ({ isCopy = false }) => (
  <ul aria-hidden={isCopy || undefined}>
    {tools.map(({ name, icon }) => (
      <li key={name} className="flex min-h-12 items-center gap-2.5 px-5 lg:px-6">
        <img src={icon} alt="" width="22" height="22" loading="lazy" className="size-[22px]" />
        <span className="whitespace-nowrap text-[0.9375rem] font-medium text-ink">{name}</span>
      </li>
    ))}
  </ul>
);

const TechStrip = () => {
  const ref = useSeen({ once: false, rootMargin: "0px" });

  return (
    <div ref={ref} className="strip">
      <div className="strip__track">
        <ToolList />
        <ToolList isCopy />
      </div>
    </div>
  );
};

export default TechStrip;
