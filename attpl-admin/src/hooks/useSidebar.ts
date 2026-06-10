"use client";

import { useEffect, useState } from "react";

export function useSidebar() {
  const [collapsed, setCollapsed] =
    useState(false);

  useEffect(() => {
    const stored =
      localStorage.getItem(
        "sidebar-collapsed"
      );

    if (stored) {
      setCollapsed(
        JSON.parse(stored)
      );
    }
  }, []);

  const toggle = () => {
    const next = !collapsed;

    setCollapsed(next);

    localStorage.setItem(
      "sidebar-collapsed",
      JSON.stringify(next)
    );
  };

  return {
    collapsed,
    toggle,
  };
}