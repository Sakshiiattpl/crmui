"use client";

import { ReactNode } from "react";
import { usePermission } from "@/hooks/usePermission";

interface Props {
  permission: string;
  children: ReactNode;
}

export default function PermissionGuard({
  permission,
  children,
}: Props) {
  const allowed =
    usePermission(permission);

  if (!allowed) {
    return null;
  }

  return <>{children}</>;
}