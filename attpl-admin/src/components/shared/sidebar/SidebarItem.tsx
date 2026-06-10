"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NavigationItem } from "@/types/navigation.types";

interface Props {
  item: NavigationItem;
  collapsed: boolean;
}

export default function SidebarItem({
  item,
  collapsed,
}: Props) {
  const pathname = usePathname();

  const Icon = item.icon;

  const active =
    pathname === item.path ||
    pathname.startsWith(
      `${item.path}/`
    );

  return (
    <Link
      href={item.path}
      className={`
      flex
      items-center
      gap-3
      rounded-xl
      px-4
      py-3
      transition-all
      ${
        active
          ? "bg-[#7E3285] text-white"
          : "hover:bg-gray-100"
      }
      `}
    >
      <Icon size={20} />

      {!collapsed && (
        <span>{item.label}</span>
      )}
    </Link>
  );
}