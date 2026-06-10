"use client";

import { useSelector } from "react-redux";

import { RootState } from "@/redux/store";
import { getNavigation } from "@/lib/naviagtion";

import SidebarGroup from "./SidebarGroup";
import SidebarToggle from "./SidebarToggle";

import { useSidebar } from "@/hooks/useSidebar";
import { ROLES, Role } from "@/constants/roles";



export default function Sidebar() {
  const { collapsed, toggle } =
    useSidebar();

const role = useSelector(
  (state: RootState) =>
    state.auth.user?.role as Role | undefined
);

const navigation = getNavigation(
  role ?? ROLES.SUPER_ADMIN
);

  return (
    <aside
      className={`
      border-r
      bg-white
      transition-all
      duration-300
      ${
        collapsed
          ? "w-20"
          : "w-72"
      }
      `}
    >
      <div
        className="
        flex
        items-center
        justify-between
        border-b
        p-5
        "
      >
        {!collapsed && (
          <div>
            <h1
              className="
              text-2xl
              font-bold
              text-[#7E3285]
              "
            >
              ATTPL
            </h1>

            <p className="text-xs text-gray-500">
              Enterprise Platform
            </p>
          </div>
        )}

        <SidebarToggle
          collapsed={collapsed}
          onToggle={toggle}
        />
      </div>

      <nav className="space-y-6 p-4">
        {navigation.map((group) => (
          <SidebarGroup
            key={group.title}
            group={group}
            collapsed={collapsed}
          />
        ))}
      </nav>
    </aside>
  );
}