"use client";

import { redirect } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";
import { getHomeHrefForRole } from "@/lib/acl";
import { AuthLoading } from "@/components/auth/auth-loading";

export function OnboardingGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, isSocietyCreated, user } = useAuth();

  if (isLoading) {
    return (
      <>
        <div className="hidden" aria-hidden="true">
          {children}
        </div>
        <AuthLoading />
      </>
    );
  }

  if (!isAuthenticated) {
    redirect("/login");
  }

  if (isSocietyCreated) {
    redirect(getHomeHrefForRole(user?.role));
  }

  return children;
}
