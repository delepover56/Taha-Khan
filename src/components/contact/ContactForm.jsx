import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import TextField from "@/components/contact/TextField";
import {
  getEmailConfig,
  getEmailErrorMessage,
  sendEmail,
  trimEmailValue,
  trimValue,
} from "@/lib/contactEmail";
import contactData from "@/data/contactData.json";
import { cx } from "@/lib/cx";

const { purposes } = contactData.formIntro;

const FORM_MIN_FILL_TIME_MS = 3000;
const SUBMISSION_COOLDOWN_MS = 15000;

const FIELD_LIMITS = {
  name: 80,
  email: 254,
  subject: 120,
  message: 1000,
};

const HTML_INJECTION_PATTERN =
  /<\s*\/?\s*[a-z][^>]*>|javascript\s*:|on[a-z]+\s*=|&lt;\s*\/?\s*[a-z]|&#x?0*3c/i;

const hasUnsafeContent = (value) => HTML_INJECTION_PATTERN.test(value);

const getTimestamp = () => performance.now();

const validatePlainText = (label) => (value) => {
  const trimmedValue = trimValue(value);

  if (!trimmedValue) {
    return `${label} is required`;
  }

  if (hasUnsafeContent(trimmedValue)) {
    return `${label} cannot include HTML or script content`;
  }

  return true;
};

const ContactForm = () => {
  const [emailStatus, setEmailStatus] = useState({ type: "", message: "" });
  const [formStartedAt, setFormStartedAt] = useState(getTimestamp);
  const [cooldownUntil, setCooldownUntil] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onTouched", defaultValues: { subject: "", message: "" } });
  const [subject, message] = useWatch({ control, name: ["subject", "message"] });

  const handleFieldChange = () => {
    if (emailStatus.type) setEmailStatus({ type: "", message: "" });
  };

  const onSubmit = async (data) => {
    if (data.company?.trim()) {
      return;
    }

    const submittedAt = getTimestamp();

    if (submittedAt - formStartedAt < FORM_MIN_FILL_TIME_MS) {
      setEmailStatus({
        type: "error",
        message: "Please take a moment to complete the form before sending.",
      });
      return;
    }

    if (submittedAt < cooldownUntil) {
      setEmailStatus({
        type: "error",
        message: "Please wait a moment before sending another message.",
      });
      return;
    }

    const emailConfig = await getEmailConfig();

    if (!emailConfig) {
      setEmailStatus({
        type: "error",
        message:
          "The contact form is temporarily unavailable. Please email me directly instead.",
      });
      return;
    }

    const payload = {
      name: trimValue(data.name),
      email: trimEmailValue(data.email),
      phone: trimValue(data.phone),
      subject: trimValue(data.subject),
      message: trimValue(data.message),
    };

    try {
      setCooldownUntil(submittedAt + SUBMISSION_COOLDOWN_MS);

      await sendEmail(emailConfig, {
        ...payload,
        from_name: payload.name,
        from_email: payload.email,
        reply_to: payload.email,
      });
      setEmailStatus({
        type: "success",
        message: "Your message was sent successfully.",
      });
      setFormStartedAt(getTimestamp());
      reset();
    } catch (error) {
      console.error("EmailJS send failed:", error);
      setEmailStatus({ type: "error", message: getEmailErrorMessage(error) });
    }
  };

  const nameField = register("name", {
    required: "Name is required",
    minLength: {
      value: 2,
      message: "Name must be at least 2 characters",
    },
    maxLength: {
      value: FIELD_LIMITS.name,
      message: `Name must be ${FIELD_LIMITS.name} characters or fewer`,
    },
    pattern: {
      value: /^[A-Za-z\s]+$/,
      message: "Name can only contain letters",
    },
    validate: validatePlainText("Name"),
    setValueAs: trimValue,
  });

  const emailField = register("email", {
    required: "Email is required",
    maxLength: {
      value: FIELD_LIMITS.email,
      message: `Email must be ${FIELD_LIMITS.email} characters or fewer`,
    },
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Invalid email format",
    },
    validate: (value) => (trimValue(value) ? true : "Email is required"),
    setValueAs: trimEmailValue,
  });

  const phoneField = register("phone", {
    required: "Phone number is required",
    pattern: {
      value: /^[+()\s\d-]+$/,
      message: "Phone can include numbers, spaces, +, and -",
    },
    validate: (value) =>
      value.replace(/\D/g, "").length >= 7
        ? true
        : "Phone must be at least 7 digits",
    setValueAs: trimValue,
  });

  const subjectField = register("subject", {
    required: "Purpose is required",
    minLength: {
      value: 3,
      message: "Purpose must be at least 3 characters",
    },
    maxLength: {
      value: FIELD_LIMITS.subject,
      message: `Purpose must be ${FIELD_LIMITS.subject} characters or fewer`,
    },
    pattern: {
      value: /^[^<>]*$/,
      message: "Purpose cannot include < or > characters",
    },
    validate: validatePlainText("Purpose"),
    setValueAs: trimValue,
  });

  const messageField = register("message", {
    required: "Message is required",
    minLength: {
      value: 20,
      message: "Message must be at least 20 characters",
    },
    maxLength: {
      value: FIELD_LIMITS.message,
      message: `Message must be ${FIELD_LIMITS.message} characters or fewer`,
    },
    pattern: {
      value: /^[^<>]*$/,
      message: "Message cannot include < or > characters",
    },
    validate: validatePlainText("Message"),
    setValueAs: trimValue,
  });

  const withStatusReset = (field) => ({
    ...field,
    onChange: (event) => {
      field.onChange(event);
      handleFieldChange();
    },
  });

  const pickPurpose = (purpose) => {
    setValue("subject", purpose, { shouldDirty: true, shouldTouch: true, shouldValidate: true });
    handleFieldChange();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid flex-1 grid-rows-[auto_auto_auto_1fr_auto] gap-x-4 gap-y-5 max-md:grid-rows-none md:grid-cols-2">
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        {...register("company")}
      />

      <TextField
        id="contact-name"
        label="Full name"
        type="text"
        icon="person"
        placeholder="Your name"
        autoComplete="name"
        maxLength={FIELD_LIMITS.name}
        error={errors.name}
        {...nameField}
        onChange={(event) => {
          event.target.value = event.target.value.replace(/[^A-Za-z\s]/g, "");
          nameField.onChange(event);
          handleFieldChange();
        }}
      />
      <TextField
        id="contact-email"
        label="Email address"
        type="email"
        icon="email"
        placeholder="you@example.com"
        autoComplete="email"
        spellCheck={false}
        maxLength={FIELD_LIMITS.email}
        error={errors.email}
        {...withStatusReset(emailField)}
      />
      <TextField
        id="contact-phone"
        label="Phone number"
        type="tel"
        icon="phone"
        placeholder="With country code"
        autoComplete="tel"
        error={errors.phone}
        {...withStatusReset(phoneField)}
      />
      <TextField
        id="contact-subject"
        label="Project purpose"
        type="text"
        icon="tag"
        placeholder="Type or pick below"
        autoComplete="off"
        maxLength={FIELD_LIMITS.subject}
        error={errors.subject}
        {...withStatusReset(subjectField)}
      />
      <div role="group" aria-label="Common purposes" className="-mt-2 flex flex-wrap gap-2 md:col-span-2">
        {purposes.map((purpose) => (
          <button
            key={purpose}
            type="button"
            aria-pressed={subject === purpose}
            onClick={() => pickPurpose(purpose)}
            className="choice"
          >
            {purpose}
          </button>
        ))}
      </div>

      <TextField
        as="textarea"
        id="contact-message"
        label="Tell me about the project"
        rows="6"
        placeholder="What do you need, who is it for, and when do you need it?"
        hint={
          <span className="tabular-nums text-muted">
            {message.length} / {FIELD_LIMITS.message}
          </span>
        }
        maxLength={FIELD_LIMITS.message}
        error={errors.message}
        className="flex flex-col md:col-span-2 [&>.relative]:flex-1"
        {...withStatusReset(messageField)}
      />

      <div className="flex flex-col gap-3 md:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn btn-solid min-h-[3.125rem] w-full">
          {isSubmitting ? "Sending…" : "Send Message"}
        </button>
        {/* Always in the page, so screen readers announce a message when it arrives. */}
        <p
          role="status"
          className={cx(
            "text-[0.9375rem] empty:hidden",
            emailStatus.type === "error" ? "text-danger" : "text-cyan"
          )}
        >
          {emailStatus.message}
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
