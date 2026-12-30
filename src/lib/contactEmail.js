// EmailJS setup and sending. The EmailJS code itself is only downloaded when a message is sent.

const EMAILJS_RUNTIME_CONFIG_URL = "/emailjs-config.json";

const EMAILJS_ENV_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? "",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() ?? "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? "",
};

const EMAILJS_CONFIG_REQUIREMENTS = [
  { envKey: "VITE_EMAILJS_SERVICE_ID", configKey: "serviceId" },
  { envKey: "VITE_EMAILJS_TEMPLATE_ID", configKey: "templateId" },
  { envKey: "VITE_EMAILJS_PUBLIC_KEY", configKey: "publicKey" },
];

export const trimValue = (value) => (typeof value === "string" ? value.trim() : "");

export const trimEmailValue = (value) => trimValue(value).toLowerCase();

let runtimeEmailConfigPromise;

const isPlaceholderValue = (value) =>
  value.toLowerCase().startsWith("your_emailjs_");

const normalizeEmailConfig = (config) => ({
  serviceId: trimValue(config?.serviceId ?? config?.VITE_EMAILJS_SERVICE_ID),
  templateId: trimValue(
    config?.templateId ?? config?.VITE_EMAILJS_TEMPLATE_ID
  ),
  publicKey: trimValue(config?.publicKey ?? config?.VITE_EMAILJS_PUBLIC_KEY),
});

const getInvalidEmailConfigKeys = (config, source = "env") =>
  EMAILJS_CONFIG_REQUIREMENTS.filter(({ configKey }) => {
    const value = config?.[configKey] ?? "";

    return !value || isPlaceholderValue(value);
  }).map(({ envKey, configKey }) =>
    source === "runtime" ? `${EMAILJS_RUNTIME_CONFIG_URL}:${configKey}` : envKey
  );

const warnInvalidEmailConfig = (invalidKeys) => {
  if (!import.meta.env.DEV || invalidKeys.length === 0) return;

  console.warn(
    [
      `EmailJS is not configured. Missing or placeholder config key(s): ${invalidKeys.join(", ")}.`,
      "Both Vite env config and the public runtime fallback are invalid or unavailable.",
    ].join(" ")
  );
};

const invalidEnvConfigKeys = getInvalidEmailConfigKeys(EMAILJS_ENV_CONFIG);

const fetchRuntimeEmailConfig = async () => {
  if (!runtimeEmailConfigPromise) {
    runtimeEmailConfigPromise = fetch(EMAILJS_RUNTIME_CONFIG_URL, {
      cache: "no-store",
    })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        return response.json();
      })
      .then((config) => normalizeEmailConfig(config))
      .catch((error) => {
        // Forget the failure, so pressing Send again tries again.
        runtimeEmailConfigPromise = undefined;

        if (import.meta.env.DEV) {
          console.warn(
            `Unable to load EmailJS runtime config from ${EMAILJS_RUNTIME_CONFIG_URL}.`,
            error
          );
        }

        return null;
      });
  }

  return runtimeEmailConfigPromise;
};

export const getEmailConfig = async () => {
  if (invalidEnvConfigKeys.length === 0) {
    return EMAILJS_ENV_CONFIG;
  }

  const runtimeConfig = await fetchRuntimeEmailConfig();
  const invalidRuntimeConfigKeys = getInvalidEmailConfigKeys(
    runtimeConfig,
    "runtime"
  );

  if (invalidRuntimeConfigKeys.length > 0) {
    warnInvalidEmailConfig([...invalidEnvConfigKeys, ...invalidRuntimeConfigKeys]);

    return null;
  }

  return runtimeConfig;
};

export const getEmailErrorMessage = (error) => {
  if (typeof error?.status === "number") {
    switch (error.status) {
      case 400:
      case 401:
      case 404:
        return "Email service is not configured correctly. Please check the EmailJS service, template, and public key.";
      case 403:
        return "Email service rejected this request. Please check your EmailJS domain/security settings.";
      case 429:
        return "Too many messages were sent recently. Please try again later.";
      default:
        return error.text || "Email service rejected the message. Please try again later.";
    }
  }

  return "Network error while sending message. Please try again later.";
};

export const sendEmail = async ({ serviceId, templateId, publicKey }, params) => {
  const { default: emailjs } = await import("@emailjs/browser");
  return emailjs.send(serviceId, templateId, params, { publicKey });
};
