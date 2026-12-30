import { useSeen } from "@/lib/useSeen";

const SkillGroup = ({ title, description, items }) => {
  const ref = useSeen();

  return (
    <li ref={ref} className="skills__group grid gap-3 py-5 first:pt-0 last:pb-0 md:grid-cols-2 md:gap-8">
      <div>
        <h3 className="title-md">{title}</h3>
        <p className="copy mt-1">{description}</p>
      </div>
      <ul className="flex flex-wrap content-start gap-2">
        {items.map((item, index) => (
          <li key={item} className="chip" style={{ "--i": index }}>
            {item}
          </li>
        ))}
      </ul>
    </li>
  );
};

const ResumeSkills = ({ groups }) => (
  <ul className="divide-y divide-line">
    {groups.map((group) => (
      <SkillGroup key={group.title} {...group} />
    ))}
  </ul>
);

export default ResumeSkills;
