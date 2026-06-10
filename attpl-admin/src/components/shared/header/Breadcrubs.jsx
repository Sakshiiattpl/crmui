"use client";

import { usePathname } from "next/navigation";

export default function Breadcrumbs() {
  const pathname = usePathname();

  const current =
    pathname.split("/").filter(Boolean).pop() ||
    "dashboard";

  return (
    <div>
      <h1 className="text-xl font-semibold capitalize">
        {current}
      </h1>

      <p className="text-sm text-gray-500">
        ATTPL / {current}
      </p>
    </div>
  );
}