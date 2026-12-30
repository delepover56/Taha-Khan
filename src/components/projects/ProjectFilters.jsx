import * as m from "motion/react-m";

const PILL_TRANSITION = { type: "spring", stiffness: 420, damping: 36 };

const ProjectFilters = ({ filters, activeFilter, onFilterChange, counts }) => {
  const handleClick = (event, filter) => {
    onFilterChange(filter);
    // On a phone, a half-hidden tab slides fully into view.
    event.currentTarget.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  };

  return (
    <div className="work-tabs spot card">
      <div role="group" aria-label="Filter projects" className="work-tabs__scroll">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={(event) => handleClick(event, filter)}
            className="work-tab raised-link"
          >
            {activeFilter === filter ? (
              <m.span layoutId="filter-pill" transition={PILL_TRANSITION} className="raised-pill" />
            ) : null}
            {filter}
            <span className="work-tab__count">{counts[filter]}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProjectFilters;
