const PrimaryButton = ({ children, isLoading, className = '', ...buttonProps }) => {
  return (
    <button
      className={`w-full inline-flex items-center justify-center gap-2 rounded-lg bg-forest-700
        px-4 py-2.5 text-sm font-medium text-paper transition-colors
        hover:bg-forest-900 focus:outline-none focus:ring-2 focus:ring-forest-500/40
        disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
      disabled={isLoading || buttonProps.disabled}
      {...buttonProps}
    >
      {isLoading && (
        <span className="h-3.5 w-3.5 rounded-full border-2 border-paper/40 border-t-paper animate-spin" />
      )}
      {children}
    </button>
  );
};

export default PrimaryButton;
