
import { useMemo, useState } from "react";

interface UsePaginationOptions {
  initialPage?: number;
  pageSize?: number;
  totalItems: number;
}

function usePagination({
  initialPage = 1,
  pageSize = 10,
  totalItems,
}: UsePaginationOptions) {
  const [page, setPage] = useState(
    Math.max(1, initialPage)
  );

  const totalPages = Math.ceil(totalItems / pageSize);

  const currentPage = Math.min(
    page,
    Math.max(totalPages, 1)
  );

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(
    startIndex + pageSize,
    totalItems
  );

  const pagination = useMemo(() => {
    return {
      page: currentPage,
      pageSize,
      totalItems,
      totalPages,
      startIndex,
      endIndex,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    };
  }, [
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    startIndex,
    endIndex,
  ]);

  const nextPage = () => {
    setPage((previous) =>
      Math.min(previous + 1, Math.max(totalPages, 1))
    );
  };

  const previousPage = () => {
    setPage((previous) =>
      Math.max(previous - 1, 1)
    );
  };

  const goToPage = (nextPageNumber: number) => {
    setPage(
      Math.max(
        1,
        Math.min(nextPageNumber, Math.max(totalPages, 1))
      )
    );
  };

  const resetPage = () => {
    setPage(1);
  };

  return {
    ...pagination,
    nextPage,
    previousPage,
    goToPage,
    resetPage,
    setPage,
  };
}

export default usePagination;
