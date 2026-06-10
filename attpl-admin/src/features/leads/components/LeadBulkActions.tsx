interface Props {
  selectedCount: number;
  onDelete: () => void;
  onClear: () => void;
}

export default function LeadBulkActions({
  selectedCount,
  onDelete,
  onClear,
}: Props) {
  if (!selectedCount) return null;

  return (
    <div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
      <p>{selectedCount} leads selected</p>

      <div className="flex gap-2">
        <button
          onClick={onClear}
          className="rounded-lg border px-3 py-2"
        >
          Assign
        </button>

        <button
          onClick={onDelete}
          className="rounded-lg border px-3 py-2 text-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}