// Full class strings must appear literally (not built from concatenation) so
// Tailwind's content scanner picks them up even though the color is chosen at runtime.
const COLOR_MAP = {
  blue: { border: 'border-l-blue-500', badge: 'bg-blue-500' },
  purple: { border: 'border-l-purple-500', badge: 'bg-purple-500' },
  green: { border: 'border-l-emerald-500', badge: 'bg-emerald-500' },
  orange: { border: 'border-l-orange-500', badge: 'bg-orange-500' },
  red: { border: 'border-l-rose-500', badge: 'bg-rose-500' },
  brand: { border: 'border-l-brand', badge: 'bg-brand' },
};

export default function StepPanel({ color = 'blue', icon: Icon, title, description, children }) {
  const c = COLOR_MAP[color] ?? COLOR_MAP.blue;

  return (
    <section
      className={`rounded-2xl border border-l-4 border-slate-100 bg-white p-6 shadow-sm sm:p-8 ${c.border}`}
    >
      <div className="mb-6 flex items-center gap-3">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white ${c.badge}`}>
          <Icon size={18} />
        </span>
        <div>
          <h2 className="font-heading text-lg font-bold text-slate-900">{title}</h2>
          {description && <p className="text-sm text-slate-500">{description}</p>}
        </div>
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  );
}
