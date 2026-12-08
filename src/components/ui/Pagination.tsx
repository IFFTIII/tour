
interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.ceil(total / pageSize);

  // Do not render pagination when it is unnecessary.
  if (
    totalPages <= 1 ||
    pageSize <= 0 ||
    total <= 0
  ) {
    return null;
  }

  const currentPage = Math.min(
    Math.max(1, page),
    totalPages
  );

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, total);

  // Show a maximum of five page numbers.
  const visiblePageCount = Math.min(5, totalPages);

  let startPage = Math.max(
    1,
    currentPage - Math.floor(visiblePageCount / 2)
  );

  const endPage = Math.min(
    totalPages,
    startPage + visiblePageCount - 1
  );

  startPage = Math.max(
    1,
    endPage - visiblePageCount + 1
  );

  const pages = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index
  );

  const buttonStyles =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <nav
      aria-label="Pagination"
      className="
        flex flex-col items-center justify-between
        gap-4 border-t border-slate-200
        pt-4 sm:flex-row
      "
    >
      {/* Record information */}
      <p
        className="text-sm text-slate-500"
        aria-live="polite"
      >
        Showing{" "}
        <span className="font-semibold text-slate-800">
          {startItem}–{endItem}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-slate-800">
          {total}
        </span>{" "}
        results
      </p>

      {/* Page controls */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Go to previous page"
          className={`
            ${buttonStyles}
            border-slate-300 bg-white text-slate-700
            hover:bg-slate-50
          `}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        {pages.map((pageNumber) => {
          const isActive = pageNumber === currentPage;

          return (
            <button
              key={pageNumber}
              type="button"
              onClick={() => onPageChange(pageNumber)}
              aria-label={`Go to page ${pageNumber}`}
              aria-current={isActive ? "page" : undefined}
              className={`
                ${buttonStyles}
                ${
                  isActive
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                }
              `}
            >
              {pageNumber}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Go to next page"
          className={`
            ${buttonStyles}
            border-slate-300 bg-white text-slate-700
            hover:bg-slate-50
          `}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </nav>
  );
}

export default Pagination;
