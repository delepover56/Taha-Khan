import { createElement } from "react";

// A glass card lit by the shared spotlight (src/lib/spotlight.js). It holds no state of its own.
const SpotlightCard = ({ as = "div", className = "", children, ...props }) =>
  createElement(as, { ...props, className: `spot card ${className}` }, children);

export default SpotlightCard;
