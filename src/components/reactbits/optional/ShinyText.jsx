const ShinyText = ({ children, className = "" }) => {
  return (
    <span
      className={[
        "bg-[linear-gradient(110deg,var(--color-muted)_0%,var(--color-white)_35%,var(--color-cyan)_50%,var(--color-muted)_65%)] bg-[length:220%_100%] bg-clip-text text-transparent",
        "animate-[shineText_5s_ease-in-out_infinite] motion-reduce:animate-none",
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
};

export default ShinyText;
