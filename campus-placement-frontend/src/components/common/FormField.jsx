const FormField = ({ label, id, error, className = '', ...inputProps }) => {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-ink mb-1.5">
        {label}
      </label>
      <input
        id={id}
        className={`w-full rounded-lg border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400
          focus:outline-none focus:ring-2 focus:ring-forest-500/40 focus:border-forest-500
          transition-colors ${error ? 'border-danger' : 'border-border'}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormField;
