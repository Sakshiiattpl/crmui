"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

import { hasPermission } from "@/lib/accessControl";
import { Role } from "@/constants/roles";

export function usePermission(
  permission: string
) {
  const role = useSelector(
    (state: RootState) =>
      state.auth.user?.role
  );

  if (!role) {
    return false;
  }

  return hasPermission(
    role as Role,
    permission
  );
}