import * as React from "react";

type PaginationApi<T> = {
  page: number;
  totalPages: number;
  totalItems: number;
  pageItems: T[];
  prev: () => void;
  next: () => void;
  setPage: (page: number) => void;
};

export const usePagination = <T>(
  items: T[],
  pageSize: number,
  resetKey?: unknown,
): PaginationApi<T> => {
  const [page, setPage] = React.useState(1);

  React.useEffect(() => {
    setPage(1);
  }, [resetKey]);

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  React.useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const start = (page - 1) * pageSize;
  const pageItems = items.slice(start, start + pageSize);

  const prev = React.useCallback(() => {
    setPage((p) => Math.max(1, p - 1));
  }, []);

  const next = React.useCallback(() => {
    setPage((p) => Math.min(totalPages, p + 1));
  }, [totalPages]);

  return { page, totalPages, totalItems, pageItems, prev, next, setPage };
};
