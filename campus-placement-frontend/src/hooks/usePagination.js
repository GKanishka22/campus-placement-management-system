import { useState } from 'react';

export const usePagination = (initialPage = 0, initialSize = 9) => {
  const [page, setPage] = useState(initialPage);
  const [size] = useState(initialSize);

  const nextPage = (totalPages) => setPage((prev) => Math.min(prev + 1, totalPages - 1));
  const prevPage = () => setPage((prev) => Math.max(prev - 1, 0));
  const goToPage = (target) => setPage(Math.max(target, 0));
  const resetPage = () => setPage(0);

  return { page, size, nextPage, prevPage, goToPage, resetPage };
};
