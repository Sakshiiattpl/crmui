import { ROLES } from "@/constants/roles";

export type UserRole =
  (typeof ROLES)[keyof typeof ROLES];