"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { usePermission } from "@/hooks/usePermission";

interface Props {
  permission: string;
  children: React.ReactNode;
}

export default function ProtectedRoute({
  permission,
  children,
}: Props) {
  const router = useRouter();

  const allowed =
    usePermission(permission);

  useEffect(() => {
    if (!allowed) {
      router.replace(
        "/unauthorized"
      );
    }
  }, [allowed, router]);

  if (!allowed) {
    return null;
  }

  return <>{children}</>;
}