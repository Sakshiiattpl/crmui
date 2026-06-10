import { LucideIcon } from "lucide-react";

export interface NavigationItem {
  label: string;
  path: string;
  icon: LucideIcon;
  permission: string;
}

export interface NavigationGroup {
  title: string;
  items: NavigationItem[];
}