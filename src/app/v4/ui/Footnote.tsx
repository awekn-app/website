/**
 * The footnote (PLAN section 1): the site's science signature. A small superscript numeral in
 * --text-3 that links to its source on /science (stable ids ref-1, ref-2 ...). Use only on the
 * claims PLAN section 11 allows: the plans' references, the e1RM method, the food data source and
 * the WHO activity line.
 */
export function Footnote({ n, label }: { n: number; label?: string }) {
  return (
    <sup className="v4-fn">
      {/* the name starts with the visible numeral (label in name): "Source 1, the RTS RPE chart" */}
      <a href={`/science#ref-${n}`} aria-label={label ? `Source ${n}, ${label}` : `Source ${n}`}>
        {n}
      </a>
    </sup>
  );
}
