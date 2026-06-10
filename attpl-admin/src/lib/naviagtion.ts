import { NAVIGATION } from "@/config/navigation";
import { getPermissions } from "./accessControl";
import { Role } from "@/constants/roles";

export function getNavigation(role: Role) {
  const permissions = getPermissions(role);

  return NAVIGATION.map((group) => ({
    ...group,
    items: group.items.filter((item) =>
      permissions.includes(item.permission)
    ),
  })).filter((group) => group.items.length > 0);
}