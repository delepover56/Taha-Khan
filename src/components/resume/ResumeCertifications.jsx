import { A11y, Keyboard, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useCallback, useState } from "react";
import "swiper/css";
import "swiper/css/pagination";
import "./resumeCertifications.css";
import { SpotlightCard } from "@/components/reactbits";
import CertificateDetailsDialog from "@/components/resume/CertificateDetailsDialog";

const DESCRIPTION_PREVIEW_LENGTH = 155;

const getDescriptionPreview = (description = "") => {
  if (description.length <= DESCRIPTION_PREVIEW_LENGTH) return description;

  const shortenedDescription = description.slice(0, DESCRIPTION_PREVIEW_LENGTH);
  const lastCompleteWord = shortenedDescription.lastIndexOf(" ");

  return shortenedDescription.slice(0, lastCompleteWord);
};

const ResumeCertifications = ({ eyebrow, title, summary, items = [] }) => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const closeCertificateDetails = useCallback(() => {
    setSelectedCertificate(null);
  }, []);

  return (
    <>
      <section className="rounded-3xl border border-[#00ff5e22] bg-[#0a120db8] p-5 backdrop-blur-xl shadow-[0_16px_34px_rgba(0,0,0,0.45)] xxs:p-6 sm:p-7 lg:p-8">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="poppins type-caption uppercase tracking-[0.35em] text-[#7feaa0]">
            {eyebrow}
          </p>
          <h2 className="merienda type-h2 mt-2 text-white">{title}</h2>
          <span className="mt-3 block h-[2px] w-16 rounded-full bg-[#00ff5e55]" />
        </div>
        {summary && (
          <p className="poppins type-body-sm max-w-xl text-[#9fffbf]">
            {summary}
          </p>
        )}
      </div>

      <Swiper
        modules={[A11y, Keyboard, Pagination]}
        slidesPerView={1.03}
        spaceBetween={16}
        grabCursor
        loop={false}
        centeredSlides={false}
        observeParents
        observer
        watchSlidesProgress
        keyboard={{ enabled: true, onlyInViewport: true }}
        pagination={{ clickable: true, bulletElement: "button" }}
        a11y={{
          enabled: true,
          containerMessage: "Certification carousel",
          slideLabelMessage: "{{index}} of {{slidesLength}}",
          paginationBulletMessage: "Go to certification {{index}}",
        }}
        breakpoints={{
          480: { slidesPerView: 1.06, spaceBetween: 18 },
          640: { slidesPerView: 1.35, spaceBetween: 20 },
          768: { slidesPerView: 2.5, spaceBetween: 20 },
          1024: { slidesPerView: 2.5, spaceBetween: 24 },
        }}
        speed={900}
        className="resume-certifications-swiper mt-6 sm:mt-8"
      >
        {items.map((item) => (
          <SwiperSlide key={item.id}>
            <SpotlightCard className="h-full p-5 xs:p-6">
              <article className="flex h-full flex-col">
                <p className="poppins type-caption uppercase tracking-[0.3em] text-[#7feaa0]">
                  {item.period}
                </p>
                <h3 className="roboto-slab type-h4 mt-3 text-white">
                  {item.title}
                </h3>
                <p className="poppins type-body-sm mt-2 text-[#c7ffd8]">
                  {item.place}
                </p>
                {item.note && (
                  <p className="poppins type-body-sm mt-3 leading-relaxed text-[#9fffbf]">
                    {getDescriptionPreview(item.note)}
                    <span aria-hidden="true">… </span>
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(item)}
                      aria-label={`Read more about ${item.title}`}
                      className="poppins-semibold cursor-pointer text-[#00ff5e] underline decoration-[#00ff5e66] underline-offset-4 transition-colors hover:text-[#9fffbf] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff5e66]"
                    >
                      Read more
                    </button>
                  </p>
                )}
              </article>
            </SpotlightCard>
          </SwiperSlide>
        ))}
        </Swiper>
      </section>

      <CertificateDetailsDialog
        certificate={selectedCertificate}
        onClose={closeCertificateDetails}
      />
    </>
  );
};

export default ResumeCertifications;
