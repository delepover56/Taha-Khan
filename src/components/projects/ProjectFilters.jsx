import { StarBorder } from "@/components/reactbits";
import { A11y, FreeMode, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "./projectFilters.css";

const ProjectFilters = ({ filters = [], activeFilter, onFilterChange, counts = {} }) => {
  return (
    <Swiper
      modules={[A11y, FreeMode, Keyboard]}
      slidesPerView="auto"
      spaceBetween={12}
      freeMode={{ enabled: true, momentum: true }}
      grabCursor
      loop={false}
      keyboard={{ enabled: true, onlyInViewport: true }}
      a11y={{
        enabled: true,
        containerMessage: "Project filters",
        slideLabelMessage: "Filter {{index}} of {{slidesLength}}",
      }}
      observer
      observeParents
      watchOverflow
      className="project-filters-swiper"
      role="group"
      aria-label="Filter projects"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter;
        const count = counts[filter] ?? 0;

        return (
          <SwiperSlide key={filter}>
            <StarBorder
              type="button"
              aria-pressed={isActive}
              onClick={() => onFilterChange(filter)}
              className={[
                "poppins-semibold rounded-full text-[10px] uppercase tracking-[0.24em] transition-colors duration-200 sm:text-[11px]",
                isActive
                  ? "text-white shadow-[0_0_18px_rgba(0,255,94,0.18)]"
                  : "text-[#9fffbf] hover:text-white",
              ].join(" ")}
              contentClassName="min-h-10 whitespace-nowrap px-4 py-2 sm:px-5"
            >
              {filter} ({count})
            </StarBorder>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
};

export default ProjectFilters;
