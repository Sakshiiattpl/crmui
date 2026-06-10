interface Props {
  value?: string;
  onChange: (
    value: string
  ) => void;
}

const users = [
  "Rahul Sharma",
  "Priya Patel",
  "Amit Kumar",
  "Neha Singh",
];

export default function LeadAssigneeSelect({
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      className="
      w-full
      rounded-xl
      border
      p-3
      "
    >
      <option value="">
        Select Owner
      </option>

      {users.map((user) => (
        <option
          key={user}
          value={user}
        >
          {user}
        </option>
      ))}
    </select>
  );
}