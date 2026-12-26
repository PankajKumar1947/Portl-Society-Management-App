"use client";

import { useCallback } from "react";
import { useAccessControl, useAccessControlContext } from "@repo/operations";
import type { AclResourceName } from "@repo/schema";

export type AccessAction = "view" | "create" | "update" | "delete";

export function useAppAccessControl(resource?: AclResourceName) {
  const access = useAccessControl(resource);
  const { data } = useAccessControlContext();

  const can = useCallback(
    (target: AclResourceName, action: AccessAction) => {
      if (access.isSuperUser) return true;
      return data?.resources?.[target]?.[action] ?? false;
    },
    [access.isSuperUser, data],
  );

  return { ...access, can };
}
