const Pagination = ({ page, totalPages, onPrev, onNext, onGoTo }) => {
  if (totalPages <= 1) return null;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i);
  const visiblePages = pageNumbers.filter(
    (p) => p === 0 || p === totalPages - 1 || Math.abs(p - page) <= 1
  );

  return (
    <div className="flex items-center justify-center gap-1.5 mt-8">
      <button
        onClick={onPrev}
        disabled={page === 0}
        className="rounded-lg border border-border px-3 py-1.5 text-sm text-ink disabled:opacity-40
          disabled:cursor-not-allowed hover:bg-paper-dim transition-colors"
      >
        Prev
      </button>

      {visiblePages.map((p, idx) => {
        const prevVisible = visiblePages[idx - 1];
        const showEllipsis = prevVisible !== undefined && p - prevVisible > 1;
        return (
          <span key={p} className="flex items-center gap-1.5">
            {showEllipsis && <span className="px-1 text-slate-400">…</span>}
            <button
              onClick={() => onGoTo(p)}
              className={`h-8 w-8 rounded-lg text-sm font-medium transition-colors ${
                p === page ? 'bg-forest-700 text-paper' : 'text-ink hover:bg-paper-dim'
              }`}
            >
              {p + 1}
            </button>
          </span>
        );
      })}

      <button
        onClick={onNext}
        disabled={page === totalPages - 1}
        className="rounded-lg border border-border px-3 py-1.5 text-sm text-ink disabled:opacity-40
          disabled:cursor-not-allowed hover:bg-paper-dim transition-colors"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
