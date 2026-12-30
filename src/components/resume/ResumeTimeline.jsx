import { useSeen } from "@/lib/useSeen";

const ResumeTimeline = ({ items }) => {
  const ref = useSeen();

  return (
    <ol ref={ref} className="timeline">
      {items.map((item) => (
        <li key={item.id} className="timeline__item">
          <p className="text-sm font-medium text-cyan">{item.period}</p>
          <h3 className="title-md mt-1">{item.title}</h3>
          <p className="mt-0.5 text-[0.9375rem] text-ink">{item.place}</p>
          <p className="copy mt-2">{item.note}</p>
        </li>
      ))}
    </ol>
  );
};

export default ResumeTimeline;
