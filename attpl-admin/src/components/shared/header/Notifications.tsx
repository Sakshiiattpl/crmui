"use client";

import { useState } from "react";
import { Bell } from "lucide-react";

export default function Notifications() {
  const [open, setOpen] =
    useState(false);

  return (
    <div className="relative">
      <button
        onClick={() =>
          setOpen(!open)
        }
        className="
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-xl
        border
        "
      >
        <Bell size={18} />
      </button>

      {open && (
        <div
          className="
          absolute
          right-0
          mt-2
          w-72
          rounded-xl
          border
          bg-white
          p-4
          shadow-lg
          "
        >
          <p className="font-medium">
            Notifications
          </p>

          <ul className="mt-3 space-y-2 text-sm">
            <li>New Lead Assigned</li>
            <li>Investor Updated</li>
            <li>Report Generated</li>
          </ul>
        </div>
      )}
    </div>
  );
}