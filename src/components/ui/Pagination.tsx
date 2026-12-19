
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
  // Avoid division by zero and invalid pagination values.
  if (pageSize <= 0 || total <= 0) {
    return null;
  }

  const totalPages = Math.ceil(total / pageSize);

  // Do not render pagination when it is unnecessary.
  if (totalPages <= 1) {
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

  const buttonStyles = `
    inline-flex h-9 min-w-9 items-center justify-center
    rounded-xl border px-3
    text-sm font-medium
    backdrop-blur-xl
    transition-all duration-200
    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-blue-500/60
    focus-visible:ring-offset-2
    disabled:cursor-not-allowed
    disabled:opacity-40
    dark:focus-visible:ring-[#78B5C0]
    dark:focus-visible:ring-offset-slate-900
  `;

  const inactiveButtonStyles = `
    border-white/70 bg-white/35
    text-slate-700 shadow-sm
    hover:border-white hover:bg-white/65
    hover:shadow-md hover:shadow-slate-900/5
    active:scale-95
    dark:border-slate-600/70
    dark:bg-slate-800/60
    dark:text-slate-300
    dark:hover:border-slate-500
    dark:hover:bg-slate-700/80
    dark:hover:text-white
    dark:hover:shadow-black/20
  `;

  return (
    <nav
      aria-label="Pagination"
      className="
        flex flex-col items-center justify-between
        gap-4 border-t border-white/60
        pt-5 sm:flex-row
        dark:border-slate-700/80
      "
    >
      {/* Record Information */}
      <p
        className="text-sm text-slate-500 dark:text-slate-400"
        aria-live="polite"
      >
        Showing{" "}
        <span className="font-semibold text-slate-800 dark:text-slate-100">
          {startItem}–{endItem}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-slate-800 dark:text-slate-100">
          {total}
        </span>{" "}
        results
      </p>

      {/* Page Controls */}
      <div className="flex items-center gap-1.5">
        {/* Previous Page */}
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Go to previous page"
          className={`
            ${buttonStyles}
            ${inactiveButtonStyles}
          `}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        {/* Page Numbers */}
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
                    ? `
                      border-blue-500/80
                      bg-blue-600
                      text-white
                      shadow-md shadow-blue-600/20
                      hover:bg-blue-700
                      dark:border-[#78B5C0]/70
                      dark:bg-[#367F91]
                      dark:text-white
                      dark:shadow-[#367F91]/20
                      dark:hover:bg-[#2D6D7D]
                    `
                    : inactiveButtonStyles
                }
              `}
            >
              {pageNumber}
            </button>
          );
        })}

        {/* Next Page */}
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Go to next page"
          className={`
            ${buttonStyles}
            ${inactiveButtonStyles}
          `}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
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
