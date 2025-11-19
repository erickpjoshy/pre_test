import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

interface ResoursePaginationProps {
  Data: any;
  page: number;
  totalPages: number;
  handlePageChange: (page: number) => void;
}
export default function ResoursePagination({
  Data,
  page,
  totalPages,
  handlePageChange,
}: ResoursePaginationProps) {
  const isPrevDisabled = page === 1;
  const isNextDisabled = page === totalPages;

  return (
    <div>
      {Data?.count > 0 && (
        <Pagination className="flex justify-start mt-4 text-primary">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={
                  !isPrevDisabled ? () => handlePageChange(page - 1) : undefined
                }
                className={`${
                  isPrevDisabled
                    ? 'cursor-not-allowed opacity-50 pointer-events-none'
                    : 'cursor-pointer'
                }`}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, i) => (
              <PaginationItem key={i + 1} className="cursor-pointer">
                <PaginationLink
                  onClick={() => handlePageChange(i + 1)}
                  isActive={i + 1 === page}
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                onClick={
                  !isNextDisabled ? () => handlePageChange(page + 1) : undefined
                }
                className={`${
                  isNextDisabled
                    ? 'cursor-not-allowed opacity-50 pointer-events-none'
                    : 'cursor-pointer'
                }`}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}
