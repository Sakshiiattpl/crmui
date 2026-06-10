import { ROLES } from "./roles";

export const menuItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    roles: Object.values(ROLES),
  },

  {
    label: "Users",
    path: "/users",
    roles: [ROLES.SUPER_ADMIN],
  },

  {
    label: "Leads",
    path: "/leads",
    roles: [
      ROLES.SALES_MANAGER,
      ROLES.SALES_EXECUTIVE,
    ],
  },

  {
    label: "Investors",
    path: "/investors",
    roles: [
      ROLES.INVESTOR_MANAGER,
      ROLES.CEO,
    ],
  },
];