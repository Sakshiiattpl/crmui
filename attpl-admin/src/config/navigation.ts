import {
  LayoutDashboard,
  BarChart3,
  Users,
  MessageSquare,
  Landmark,
  Sprout,
} from "lucide-react";

import { PERMISSIONS } from "@/constants/permission";
import {
  NavigationGroup,
} from "@/types/navigation.types";

export const NAVIGATION: NavigationGroup[] = [
  {
    title: "CORE",
    items: [
      {
        label: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
        permission: PERMISSIONS.VIEW_DASHBOARD,
      },
      {
        label: "Analytics",
        path: "/analytics",
        icon: BarChart3,
        permission: PERMISSIONS.VIEW_ANALYTICS,
      },
    ],
  },

  {
    title: "CRM",
    items: [
      {
        label: "Leads",
        path: "/leads",
        icon: Users,
        permission: PERMISSIONS.VIEW_LEADS,
      },
      {
        label: "Conversations",
        path: "/conversations",
        icon: MessageSquare,
        permission: PERMISSIONS.VIEW_CONVERSATIONS,
      },
    ],
  },

  {
    title: "BUSINESS",
    items: [
      {
        label: "Investors",
        path: "/investors",
        icon: Landmark,
        permission: PERMISSIONS.VIEW_INVESTORS,
      },
      {
        label: "Farmers",
        path: "/farmers",
        icon: Sprout,
        permission: PERMISSIONS.VIEW_FARMERS,
      },
    ],
  },
];