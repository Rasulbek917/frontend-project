interface Category {
  id: string;
  name: string;
}

export default function CategoryTabs({
  categories,
  active,
  onSelect,
}: {
  categories: Category[];
  active: string;
  onSelect: (id: string) => void;
}) {
  const all = [{ id: "ALL", name: "ALL" }, ...categories];
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-3">
      {all.map((c) => (
        <button
          key={c.id}
          onClick={() => onSelect(c.id)}
          className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
            active === c.id ? "bg-brand-500 text-white" : "bg-brand-50 text-char/70"
          }`}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
