
interface InclusionsListProps {
  items: string[];
  title?: string;
}

function InclusionsList({
  items,
  title = "What's Included",
}: InclusionsListProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <h2 className="text-lg font-bold text-slate-900">{title}</h2>

      {items.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">
          Inclusion details have not been provided yet.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((item, index) => (
            <li
              key={`${index}-${item}`}
              className="flex items-start gap-3 text-sm leading-6 text-slate-600"
            >
              <span
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-700"
                aria-hidden="true"
              >
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default InclusionsList;
