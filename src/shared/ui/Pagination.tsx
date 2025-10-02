import MUIPagination from '@mui/material/Pagination';

interface PaginationProps {
  currentPage: number;
  onPageChange: (page: number) => void;
  hasNextPage?: boolean;
  hasPrevPage?: boolean;
}

export function Pagination({ currentPage, onPageChange, hasNextPage = true }: PaginationProps) {
  const count = currentPage + (hasNextPage ? 1 : 0);
  const page = Math.min(currentPage, count);
  return (
    <MUIPagination 
      page={page}
      count={Math.max(1, count)}
      onChange={(_, value) => onPageChange(value)}
      showFirstButton
      showLastButton
      siblingCount={0}
    />
  );
}
