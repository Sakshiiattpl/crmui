import { Role } from "@/constants/roles";
import { PERMISSIONS } from "@/constants/permission";

export const MENU = [
  {
    label: "Dashboard",
    path: "/dashboard",
    permission: PERMISSIONS.VIEW_DASHBOARD,
  },
  {
    label: "Users",
    path: "/users",
    permission: PERMISSIONS.VIEW_USERS,
  },
  {
    label: "Leads",
    path: "/leads",
    permission: PERMISSIONS.VIEW_LEADS,
  },
  {
    label: "Investors",
    path: "/investors",
    permission: PERMISSIONS.VIEW_INVESTORS,
  },
  {
    label: "Conversations",
    path: "/conversations",
    permission: PERMISSIONS.VIEW_CONVERSATIONS,
  },
  {
    label: "Farmers",
    path: "/farmers",
    permission: PERMISSIONS.VIEW_FARMERS,
  },
  {
    label: "Analytics",
    path: "/analytics",
    permission: PERMISSIONS.VIEW_ANALYTICS,
  },
];

import { getPermissions } from "./accessControl";

export function getMenuByRole(role: Role) {
  const permissions = getPermissions(role);

  return MENU.filter((item) =>
    permissions.includes(item.permission)
  );
}