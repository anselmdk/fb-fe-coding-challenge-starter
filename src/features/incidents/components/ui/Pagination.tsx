type PaginationProps = {
  page: number;
  totalPages: number;
  totalItems: number;
  onPrev: () => void;
  onNext: () => void;
};

const Pagination = ({
  page,
  totalPages,
  totalItems,
  onPrev,
  onNext,
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between border-t border-slate-200 px-6 py-3">
      <div className="text-sm text-slate-600">
        Page <strong>{page}</strong> of <strong>{totalPages}</strong>{" "}
        <span className="text-slate-400">({totalItems} incidents)</span>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={page === 1}
          className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Prev
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={page === totalPages}
          className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
