import { LeadStatus } from "../types/lead.types";

interface Props {
  status: LeadStatus;
}

export default function LeadStatusBadge({
  status,
}: Props) {
  const colors = {
    NEW: "bg-blue-100 text-blue-700",
    CONTACTED:
      "bg-yellow-100 text-yellow-700",
    QUALIFIED:
      "bg-purple-100 text-purple-700",
    PROPOSAL:
      "bg-orange-100 text-orange-700",
    NEGOTIATION:
      "bg-indigo-100 text-indigo-700",
    WON:
      "bg-green-100 text-green-700",
    LOST:
      "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`
      rounded-full
      px-3
      py-1
      text-xs
      font-medium
      ${colors[status]}
      `}
    >
      {status}
    </span>
  );
}