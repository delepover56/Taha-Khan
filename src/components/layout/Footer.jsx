import { memo } from "react";
import tools from "@/data/tools.json";

const BUILT_WITH = ["React", "Vite", "Tailwind CSS"].map((name) =>
  tools.find((tool) => tool.name === name)
);
// 2027 from now on, then it follows the calendar by itself.
const YEAR = Math.max(2027, new Date().getFullYear());

const Footer = () => (
  <footer className="mt-10 flex flex-col gap-3 border-t border-line pt-6 pb-24 text-sm text-muted md:flex-row md:items-center md:justify-between lg:pb-8">
    <p>Copyright {YEAR} Taha Khan. All rights reserved.</p>
    <div className="flex items-center gap-3">
      <p>Built with</p>
      <ul className="flex items-center gap-3">
        {BUILT_WITH.map(({ name, icon }) => (
          <li key={name} title={name}>
            <img src={icon} alt={name} width="20" height="20" className="size-5 object-contain" />
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default memo(Footer);
