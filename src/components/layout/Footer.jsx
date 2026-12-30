import { memo } from "react";

const Footer = () => (
  <footer className="mt-10 flex flex-col gap-1 border-t border-line pt-6 pb-24 text-sm text-muted md:flex-row md:justify-between lg:pb-8">
    <p>Copyright {new Date().getFullYear()} Taha Khan. All rights reserved.</p>
    <p>Built with React, Vite, Tailwind</p>
  </footer>
);

export default memo(Footer);
