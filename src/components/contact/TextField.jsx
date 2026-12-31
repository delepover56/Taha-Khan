import ContactIcon from "@/assets/icons/ContactIcon";
import { cx } from "@/lib/cx";

// A labelled input with its error message. Pass as="textarea" for longer text.
// `hint` sits opposite the label.
const TextField = ({ as: Control = "input", id, label, hint, icon, error, className, ...props }) => (
  <div className={className}>
    <div className="flex items-baseline justify-between gap-3 pb-1.5 text-sm">
      <label htmlFor={id} className="font-medium text-ink">
        {label}
      </label>
      {hint}
    </div>
    <div className="relative">
      {icon ? (
        <span className="field-icon">
          <ContactIcon name={icon} />
        </span>
      ) : null}
      <Control
        id={id}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cx("field", Control === "textarea" && "h-full min-h-44 resize-none")}
        {...props}
      />
    </div>
    {error ? (
      <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-danger">
        {error.message}
      </p>
    ) : null}
  </div>
);

export default TextField;
