import { DialogHost } from "@/components/dialog/Dialog";
import { SpotlightCard } from "@/components/reactbits";
import CertificateDialog from "@/components/resume/CertificateDialog";
import { useSelection } from "@/lib/useSelection";

const ResumeCertifications = ({ items }) => {
  const { selection, open, close } = useSelection();

  return (
    <>
      <ul className="grid gap-3">
        {items.map((item) => (
          <SpotlightCard
            key={item.id}
            as="li"
            data-origin
            className="flex items-center justify-between gap-4 p-4 md:px-5"
          >
            <div>
              <h3 className="title-md">{item.title}</h3>
              <p className="mt-0.5 text-sm text-muted">
                {item.place}, {item.period}
              </p>
            </div>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`Read more about ${item.title}`}
              onClick={(event) => open(event, item)}
              className="text-link shrink-0 after:absolute after:inset-0"
            >
              Read more
            </button>
          </SpotlightCard>
        ))}
      </ul>

      <DialogHost>
        {selection ? (
          <CertificateDialog
            key={selection.item.id}
            certificate={selection.item}
            origin={selection.origin}
            onClose={close}
          />
        ) : null}
      </DialogHost>
    </>
  );
};

export default ResumeCertifications;
