"use client";

import Link from "next/link";
import { KeyRoundIcon, LogOutIcon, ShieldCheckIcon } from "lucide-react";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";

export function ProfileSettings() {
  const { user, signOut } = useAuth();

  return (
    <InfoGrid columns={2}>
      <InfoSection
        icon={<KeyRoundIcon />}
        title="Security"
        description="Manage password recovery and account verification."
        actions={
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<Link href="/forgot-password" />}
          >
            Reset password
          </Button>
        }
      >
        <InfoGrid columns={1}>
          <InfoField label="Account email" value={user?.email} emptyFallback="—" />
          <InfoField
            label="Email verification"
            value={user?.emailVerified ? "Verified" : "Unverified"}
          />
        </InfoGrid>
      </InfoSection>

      <InfoSection
        icon={<ShieldCheckIcon />}
        title="Session"
        description="Manage your current browser session."
        actions={
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => signOut()}
          >
            <LogOutIcon className="size-4 text-destructive" />
            <span>Sign out</span>
          </Button>
        }
      >
        <InfoGrid columns={1}>
          <InfoField label="Status" value="Signed in" />
          <InfoField label="Role" value={user?.role ?? "—"} />
        </InfoGrid>
      </InfoSection>
    </InfoGrid>
  );
}
