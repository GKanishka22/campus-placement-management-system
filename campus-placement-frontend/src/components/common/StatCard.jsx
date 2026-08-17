const StatCard = ({ label, value, accent = false }) => (
  <div className="rounded-xl border border-border bg-paper px-5 py-4">
    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
    <p className={`font-display text-2xl mt-1 ${accent ? 'text-gold-500' : 'text-ink'}`}>{value}</p>
  </div>
);

export default StatCard;
