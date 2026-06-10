import { PERMISSIONS } from "@/constants/permission";

export const ROUTE_PERMISSIONS = {
  "/dashboard":
    PERMISSIONS.VIEW_DASHBOARD,

  "/analytics":
    PERMISSIONS.VIEW_ANALYTICS,

  "/leads":
    PERMISSIONS.VIEW_LEADS,

  "/investors":
    PERMISSIONS.VIEW_INVESTORS,

  "/conversations":
    PERMISSIONS.VIEW_CONVERSATIONS,

  "/farmers":
    PERMISSIONS.VIEW_FARMERS,
};