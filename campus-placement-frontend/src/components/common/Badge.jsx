const variantStyles = {
  neutral: 'bg-paper-dim text-slate-600',
  gold: 'bg-gold-500/15 text-gold-500',
  forest: 'bg-forest-700/10 text-forest-700',
};

const Badge = ({ children, variant = 'neutral' }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variantStyles[variant]}`}
  >
    {children}
  </span>
);

export default Badge;
