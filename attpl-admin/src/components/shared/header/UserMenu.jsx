"use client";

import { useState } from "react";

export default function UserMenu() {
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
        items-center
        gap-3
        rounded-xl
        border
        px-3
        py-2
        "
      >
        <div
          className="
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-full
          bg-purple-100
          font-bold
          text-purple-700
          "
        >
          A
        </div>

        <div className="text-left">
          <p className="font-medium">
            Admin
          </p>

          <p className="text-xs text-gray-500">
            Super Admin
          </p>
        </div>
      </button>

      {open && (
        <div
          className="
          absolute
          right-0
          mt-2
          w-48
          rounded-xl
          border
          bg-white
          p-2
          shadow-lg
          "
        >
          <button className="w-full rounded-lg p-2 text-left hover:bg-gray-100">
            Profile
          </button>

          <button className="w-full rounded-lg p-2 text-left hover:bg-gray-100">
            Settings
          </button>

          <button className="w-full rounded-lg p-2 text-left hover:bg-gray-100">
            Logout
          </button>
        </div>
      )}
    </div>
  );
}