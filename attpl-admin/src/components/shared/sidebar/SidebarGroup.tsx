import SidebarItem from "./SidebarItem";
import { NavigationGroup } from "@/types/navigation.types";

interface Props {
  group: NavigationGroup;
  collapsed: boolean;
}

export default function SidebarGroup({
  group,
  collapsed,
}: Props) {
  return (
    <div>
      {!collapsed && (
        <p
          className="
          mb-2
          px-4
          text-xs
          font-semibold
          uppercase
          tracking-wider
          text-gray-400
          "
        >
          {group.title}
        </p>
      )}

      <div className="space-y-1">
        {group.items.map((item) => (
          <SidebarItem
            key={item.path}
            item={item}
            collapsed={collapsed}
          />
        ))}
      </div>
    </div>
  );
}