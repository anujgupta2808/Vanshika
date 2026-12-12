import { useState } from 'react';
import Pagination from './Pagination';
import EmptyState from './EmptyState';

export default function DataTable({
  columns = [],
  data = [],
  pageSize = 6,
  emptyTitle = 'No records found',
  emptyDescription = 'Try adjusting your search or filter criteria.',
}) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(data.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visibleData = data.slice((safePage - 1) * pageSize, safePage * pageSize);

  if (data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div>
      {/* Desktop & Tablet horizontal scroll table */}
      <div className="hidden sm:block overflow-x-auto rounded-2xl border border-[#E5EEEC] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F2FAF8] text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3.5 whitespace-nowrap">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EEEC]">
            {visibleData.map((row, rowIdx) => (
              <tr key={row.id || rowIdx} className="transition hover:bg-[#F7FBFA]">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3.5 text-[#203247]">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card stack for <= 640px */}
      <div className="space-y-3 sm:hidden">
        {visibleData.map((row, rowIdx) => (
          <div
            key={row.id || rowIdx}
            className="rounded-2xl border border-[#E5EEEC] bg-white p-4 shadow-sm space-y-2"
          >
            {columns.map((col) => (
              <div key={col.key} className="flex items-start justify-between gap-3 text-xs">
                <span className="font-semibold text-[#64748B]">{col.label}:</span>
                <div className="text-right font-medium text-[#203247]">
                  {col.render ? col.render(row) : row[col.key]}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={setPage}
        totalItems={data.length}
        pageSize={pageSize}
      />
    </div>
  );
}
