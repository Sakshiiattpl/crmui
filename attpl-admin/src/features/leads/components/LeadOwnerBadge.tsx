interface Props {
  owner?: string;
}

export default function LeadOwnerBadge({
  owner,
}: Props) {
  return (
    <span
      className="
      rounded-full
      bg-blue-100
      px-3
      py-1
      text-xs
      font-medium
      text-blue-700
      "
    >
      {owner || "Unassigned"}
    </span>
  );
}