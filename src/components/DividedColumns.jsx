import { cx } from "@/lib/cx";

const COLUMNS = { 2: "md:grid-cols-2", 3: "md:grid-cols-3" };

// Short notes side by side, split by a line. They stack on phones.
const DividedColumns = ({ items, className }) => (
  <dl
    className={cx(
      "divide-y divide-line md:grid md:divide-x md:divide-y-0",
      COLUMNS[items.length],
      className
    )}
  >
    {items.map((item) => (
      <div key={item.title} className="py-4 first:pt-0 last:pb-0 md:px-6 md:py-0 md:first:pl-0 md:last:pr-0">
        <dt className="title-md">{item.title}</dt>
        <dd className="copy mt-1">{item.text}</dd>
      </div>
    ))}
  </dl>
);

export default DividedColumns;
