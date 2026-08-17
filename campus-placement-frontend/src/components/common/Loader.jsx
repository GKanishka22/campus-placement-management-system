const Loader = ({ label = 'Loading…' }) => (
  <div className="flex items-center justify-center gap-2.5 py-16 text-slate-400 text-sm">
    <span className="h-4 w-4 rounded-full border-2 border-slate-300 border-t-forest-700 animate-spin" />
    {label}
  </div>
);

export default Loader;
