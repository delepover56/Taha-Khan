import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { StarBorder } from "@/components/reactbits";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const CertificateDetailsDialog = ({ certificate, onClose }) => {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!certificate) return undefined;

    const previousActiveElement = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = Array.from(
        dialogRef.current?.querySelectorAll(FOCUSABLE_SELECTOR) ?? []
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement) {
        event.preventDefault();
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus?.();
    };
  }, [certificate, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
          className="fixed inset-0 z-[300] flex items-center justify-center overflow-y-auto bg-black/70 p-3 backdrop-blur-md xs:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          role="presentation"
        >
          <motion.section
            ref={dialogRef}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-dialog-title"
            aria-describedby="certificate-dialog-description"
            className="relative my-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#00ff5e38] bg-[#07100b] p-5 shadow-[0_28px_80px_rgba(0,0,0,0.78),0_0_42px_rgba(0,255,94,0.1)] xs:p-6 sm:p-8"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={`Close ${certificate.title} certificate details`}
          className="poppins-semibold absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#00ff5e55] bg-[#06180fe8] text-xl text-[#c7ffd8] transition-colors hover:border-[#00ff5e99] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff5e88] xs:right-4 xs:top-4"
        >
          <span aria-hidden="true">&times;</span>
        </button>

        <p className="poppins type-caption pr-12 uppercase tracking-[0.3em] text-[#7feaa0]">
          {certificate.period}
        </p>
        <h2
          id="certificate-dialog-title"
          className="merienda type-h2 mt-4 pr-12 text-white"
        >
          {certificate.title}
        </h2>
        <p className="poppins type-body-sm mt-2 text-[#c7ffd8]">
          {certificate.place}
        </p>

        <p
          id="certificate-dialog-description"
          className="poppins type-body mt-5 leading-relaxed text-[#c7ffd8]"
        >
          {certificate.note}
        </p>

        {certificate.credentialId && (
          <p className="poppins type-body-sm mt-5 text-[#c7ffd8]">
            <span className="font-medium text-white">Credential ID:</span>{" "}
            {certificate.credentialId}
          </p>
        )}

        {certificate.skills?.length > 0 && (
          <div className="mt-6">
            <h3 className="poppins-semibold text-xs uppercase tracking-[0.24em] text-[#7feaa0]">
              Related skills
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {certificate.skills.map((skill) => (
                <span
                  key={skill}
                  className="poppins rounded-full border border-[#00ff5e2a] bg-[#06180f] px-3 py-1.5 text-[10px] text-[#9fffbf]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {certificate.link && (
          <div className="mt-7">
            <StarBorder
              href={certificate.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Show ${certificate.title} credential`}
              className="poppins-semibold w-full rounded-full text-center text-[10px] uppercase tracking-[0.24em] hover:text-white sm:w-max"
              contentClassName="flex min-h-10 items-center justify-center px-5 py-0"
            >
              {certificate.linkLabel || "Show credential"}
            </StarBorder>
          </div>
        )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default CertificateDetailsDialog;
