import { DialogPanel } from "@/components/dialog/Dialog";

const CertificateDialog = ({ certificate, origin, onClose }) => (
  <DialogPanel
    origin={origin}
    onClose={onClose}
    closeLabel={`Close ${certificate.title} certificate details`}
    aria-labelledby="certificate-dialog-title"
  >
    <div className="p-5 md:p-8">
      <h2 id="certificate-dialog-title" className="title-lg pr-12">
        {certificate.title}
      </h2>
      <p className="mt-2 text-sm font-medium text-cyan">
        {certificate.place}, {certificate.period}
      </p>
      <p className="copy mt-4">{certificate.note}</p>

      {certificate.credentialId ? (
        <p className="mt-4 text-[0.9375rem] text-muted">
          <span className="font-medium text-ink">Credential ID:</span> {certificate.credentialId}
        </p>
      ) : null}

      {certificate.skills?.length > 0 ? (
        <>
          <h3 className="title-md mt-6">Related skills</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {certificate.skills.map((skill) => (
              <li key={skill} className="chip">
                {skill}
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {certificate.link ? (
        <a
          href={certificate.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${certificate.linkLabel}: ${certificate.title}`}
          className="btn btn-solid mt-7"
        >
          {certificate.linkLabel}
        </a>
      ) : null}
    </div>
  </DialogPanel>
);

export default CertificateDialog;
