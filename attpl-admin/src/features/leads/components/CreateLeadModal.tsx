"use client";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function CreateLeadModal({
  open,
  onClose,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg rounded-2xl bg-white p-6">
        <h2 className="mb-6 text-xl font-semibold">
          Create Lead
        </h2>

        <div className="space-y-4">
          <input
            placeholder="Name"
            className="w-full rounded-lg border p-3"
          />

          <input
            placeholder="Phone"
            className="w-full rounded-lg border p-3"
          />

          <input
            placeholder="Email"
            className="w-full rounded-lg border p-3"
          />

          <button
            className="
            rounded-lg
            bg-[#7E3285]
            px-5
            py-3
            text-white
            "
          >
            Save Lead
          </button>
        </div>
      </div>
    </div>
  );
}