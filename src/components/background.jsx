import { memo } from "react";

const Background = () => (
  <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-page">
    <div className="absolute inset-0 bg-[radial-gradient(70rem_36rem_at_72%_-12%,color-mix(in_srgb,var(--color-violet)_26%,transparent),transparent_70%)]" />
    <div className="absolute inset-0 bg-[radial-gradient(48rem_40rem_at_-8%_104%,color-mix(in_srgb,var(--color-cyan)_9%,transparent),transparent_70%)]" />
  </div>
);

export default memo(Background);
