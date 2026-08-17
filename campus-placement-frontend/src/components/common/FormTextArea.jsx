const FormTextArea = ({ label, id, error, className = '', ...textareaProps }) => {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-ink mb-1.5">
        {label}
      </label>
      <textarea
        id={id}
        rows={3}
        className={`w-full rounded-lg border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400
          focus:outline-none focus:ring-2 focus:ring-forest-500/40 focus:border-forest-500
          transition-colors resize-y ${error ? 'border-danger' : 'border-border'}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...textareaProps}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormTextArea;
