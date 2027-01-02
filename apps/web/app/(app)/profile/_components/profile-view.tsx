"use client";

import { useState } from "react";
import {
  MailIcon,
  PencilIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserIcon,
} from "lucide-react";
import { useGetMe } from "@repo/operations";
import { UserRoles } from "@repo/schema";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/format";
import { EditProfileDialog } from "./edit-profile-dialog";
import { ProfileFamilySection } from "./profile-family-section";
import { ProfileVehiclesSection } from "./profile-vehicles-section";

function getInitials(firstName?: string, lastName?: string, email?: string) {
  const initials = `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase();
  return initials || email?.[0]?.toUpperCase() || "U";
}

function formatRoleLabel(role: string): string {
  return role
    .split("_")
    .map((part) => part.charAt(0) + part.slice(1).toLowerCase())
    .join(" ");
}

export function ProfileView() {
  const { data: user, isLoading, error, refetch } = useGetMe();
  const [editOpen, setEditOpen] = useState(false);

  if (isLoading && !user) {
    return <PageLoadingSkeleton />;
  }

  if (error || !user) {
    return (
      <StatusStateCard
        title="Unable to load profile"
        description="We could not fetch your account details."
        actionLabel="Retry"
        onAction={() => {
          void refetch();
        }}
      />
    );
  }

  const fullName =
    `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() || user.email;

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar size="lg">
              {user.profilePhoto ? (
                <AvatarImage src={user.profilePhoto} alt={fullName} />
              ) : null}
              <AvatarFallback>
                {getInitials(user.firstName, user.lastName, user.email)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle>{fullName}</CardTitle>
                <Badge variant="outline">{formatRoleLabel(user.role)}</Badge>
                <Badge variant={user.emailVerified ? "default" : "secondary"}>
                  {user.emailVerified ? "Verified" : "Unverified"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setEditOpen(true)}
          >
            <PencilIcon className="size-4" />
            <span>Edit profile</span>
          </Button>
        </CardHeader>
      </Card>

      <InfoGrid columns={2}>
        <InfoSection
          icon={<UserIcon />}
          title="Personal Information"
          description="Your name and basic profile details."
        >
          <InfoGrid columns={1}>
            <InfoField label="First name" value={user.firstName} />
            <InfoField label="Last name" value={user.lastName} />
            <InfoField
              label="Gender"
              value={
                user.gender
                  ? user.gender.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
                  : undefined
              }
              emptyFallback="Not set"
            />
            <InfoField
              label="Date of birth"
              value={
                user.dob
                  ? formatDate(user.dob, { month: "short" })
                  : undefined
              }
              emptyFallback="Not set"
            />
          </InfoGrid>
        </InfoSection>

        <InfoSection
          icon={<ShieldCheckIcon />}
          title="Contact & Account"
          description="Email, phone numbers, and role access."
        >
          <InfoGrid columns={1}>
            <InfoField icon={<MailIcon />} label="Email" value={user.email} />
            <InfoField
              icon={<PhoneIcon />}
              label="Phone number"
              value={user.phoneNumber}
            />
            <InfoField
              icon={<PhoneIcon />}
              label="Alternate phone"
              value={user.alternatePhone}
              emptyFallback="Not set"
            />
            <InfoField
              label="Role"
              value={formatRoleLabel(user.role)}
            />
          </InfoGrid>
        </InfoSection>
      </InfoGrid>

      {user.role === UserRoles.RESIDENTS ? (
        <InfoGrid columns={2}>
          <ProfileFamilySection />
          <ProfileVehiclesSection />
        </InfoGrid>
      ) : null}

      {editOpen ? (
        <EditProfileDialog
          user={user}
          open={editOpen}
          onOpenChange={setEditOpen}
        />
      ) : null}
    </div>
  );
}
