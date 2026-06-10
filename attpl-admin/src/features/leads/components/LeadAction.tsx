interface Props {
  onView: () => void;
}

export default function LeadAction({
  onView,
}: Props)  {
  return (
    <div className="flex gap-2">
      <button
        onClick={onView}
        className="rounded border px-3 py-1"
      >
        View
      </button>

      <button className="rounded bg-green-600 px-3 py-1 text-white">
        Won
      </button>

      <button className="rounded bg-red-600 px-3 py-1 text-white">
        Lost
      </button>
    </div>
  );
}