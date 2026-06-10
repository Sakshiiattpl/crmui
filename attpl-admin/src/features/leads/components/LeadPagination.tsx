interface Props {
  page: number;
  totalPages: number;
  onPageChange: (
    page: number
  ) => void;
}

export default function LeadPagination({
  page,
  totalPages,
  onPageChange,
}: Props) {
  return (
    <div className="flex items-center justify-end gap-2">
      <button
        disabled={page === 1}
        onClick={() =>
          onPageChange(page - 1)
        }
        className="
        rounded-lg
        border
        px-3
        py-2
        disabled:opacity-50
        "
      >
        Previous
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() =>
          onPageChange(page + 1)
        }
        className="
        rounded-lg
        border
        px-3
        py-2
        disabled:opacity-50
        "
      >
        Next
      </button>
    </div>
  );
}