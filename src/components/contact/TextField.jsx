import { cx } from "@/lib/cx";

// A labelled input with its error message. Pass as="textarea" for longer text.
const TextField = ({ as: Control = "input", id, label, error, className, ...props }) => (
  <div className={className}>
    <label htmlFor={id} className="block pb-1.5 text-sm font-medium text-ink">
      {label}
    </label>
    <Control
      id={id}
      aria-invalid={error ? "true" : "false"}
      aria-describedby={error ? `${id}-error` : undefined}
      className={cx("field", Control === "textarea" && "resize-none")}
      {...props}
    />
    {error ? (
      <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-danger">
        {error.message}
      </p>
    ) : null}
  </div>
);

export default TextField;
