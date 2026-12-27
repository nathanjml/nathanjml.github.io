interface ChipsProps {
  items: readonly string[];
  /** What the list is, for screen readers, e.g. "Technologies used". */
  label: string;
  className?: string;
}

/** A row of small pills, used for technology names. */
export function Chips({ items, label, className = '' }: ChipsProps) {
  if (items.length === 0) return null;

  return (
    <ul aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="rounded-full bg-chip px-3 py-1.5 text-[13px] font-medium text-body">
          {item}
        </li>
      ))}
    </ul>
  );
}
