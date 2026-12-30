import { useSeen } from "@/lib/useSeen";

// Words brighten one after another, once. Screen readers get the plain sentence.
const LitText = ({ text, className = "" }) => {
  const ref = useSeen({ rootMargin: "0px 0px -30% 0px" });

  return (
    <p ref={ref} className={`lit-text ${className}`}>
      {text.split(" ").map((word, index) => (
        <span key={index} style={{ "--i": index }}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
};

export default LitText;
