import { UserRoles, type UserRole } from "@repo/schema";

const roleLabels: Record<UserRole, string> = {
  [UserRoles.SUPER_ADMIN]: "Super admin",
  [UserRoles.ADMIN]: "Admin",
  [UserRoles.GUARD]: "Guard",
  [UserRoles.RESIDENTS]: "Resident",
};

const roleHomeHref: Record<UserRole, string> = {
  [UserRoles.SUPER_ADMIN]: "/dashboard",
  [UserRoles.ADMIN]: "/dashboard",
  [UserRoles.GUARD]: "/dashboard",
  [UserRoles.RESIDENTS]: "/dashboard",
};

export function isUserRole(value: string | undefined): value is UserRole {
  return (
    value === UserRoles.SUPER_ADMIN ||
    value === UserRoles.ADMIN ||
    value === UserRoles.GUARD ||
    value === UserRoles.RESIDENTS
  );
}

export function getRoleLabel(role: string | undefined): string {
  return isUserRole(role) ? roleLabels[role] : "";
}

export function getHomeHrefForRole(role: string | undefined): string {
  return isUserRole(role) ? roleHomeHref[role] : "/dashboard";
}
