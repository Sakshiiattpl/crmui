import {
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

interface Props {
  collapsed: boolean;
  onToggle: () => void;
}

export default function SidebarToggle({
  collapsed,
  onToggle,
}: Props) {
  return (
    <button
      onClick={onToggle}
      className="
      rounded-lg
      p-2
      hover:bg-gray-100
      "
    >
      {collapsed ? (
        <PanelLeftOpen size={20} />
      ) : (
        <PanelLeftClose size={20} />
      )}
    </button>
  );
}