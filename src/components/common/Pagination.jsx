import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  pageSize,
}) {
  if (totalPages <= 1) return null;

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-[#E5EEEC] pt-4 sm:flex-row">
      <p className="text-xs text-[#64748B]">
        Showing <span className="font-semibold text-[#203247]">{start}</span> to{' '}
        <span className="font-semibold text-[#203247]">{end}</span> of{' '}
        <span className="font-semibold text-[#203247]">{totalItems}</span> records
      </p>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E5EEEC] bg-white text-[#203247] transition hover:bg-[#DDF5EF] disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={`h-8 w-8 rounded-full text-xs font-semibold transition ${
              page === currentPage
                ? 'bg-[#19B5A9] text-white shadow-sm'
                : 'border border-[#E5EEEC] bg-white text-[#203247] hover:bg-[#DDF5EF]'
            }`}
          >
            {page}
          </button>
        ))}
        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E5EEEC] bg-white text-[#203247] transition hover:bg-[#DDF5EF] disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
