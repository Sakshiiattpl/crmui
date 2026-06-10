interface BadgeProps {
  label: string;
}

export default function Badge({
  label,
}: BadgeProps) {
  return (
    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium">
      {label}
    </span>
  );
}