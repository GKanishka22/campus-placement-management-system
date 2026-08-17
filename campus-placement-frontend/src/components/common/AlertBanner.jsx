const AlertBanner = ({ message, variant = 'error' }) => {
  if (!message) return null;

  const styles =
    variant === 'error'
      ? 'bg-danger/10 text-danger border-danger/20'
      : 'bg-success/10 text-success border-success/20';

  return (
    <div className={`mb-5 rounded-lg border px-3.5 py-2.5 text-sm ${styles}`} role="alert">
      {message}
    </div>
  );
};

export default AlertBanner;
