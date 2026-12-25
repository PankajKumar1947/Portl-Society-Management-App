"use client";

import { toast } from "sonner";
import { AclResource, type AclResourceName } from "@repo/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/components/providers/auth-provider";
import { aclContent, authContent, dashboardPlaceholderContent } from "@/content/app";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { getRoleLabel } from "@/lib/acl";

const monitoredResources: readonly AclResourceName[] = [
  AclResource.SOCIETY,
  AclResource.TOWERS,
  AclResource.RESIDENTS,
  AclResource.GUARDS,
  AclResource.VISITORS,
  AclResource.NOTICES,
  AclResource.POLLS,
  AclResource.AMENITIES,
  AclResource.COMPLAINTS,
  AclResource.HELPDESK_TICKETS,
  AclResource.SOCIALS,
  AclResource.NOTIFICATIONS,
];

export function SessionOverview() {
  const { user, isSocietyCreated, signOut } = useAuth();
  const { isLoading, can } = useAppAccessControl();
  const { sessionCard, accessCard, notificationCard } =
    dashboardPlaceholderContent;

  const fullName = user ? `${user.firstName} ${user.lastName}` : sessionCard.guest;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>{sessionCard.title}</CardTitle>
          <CardDescription>{user?.email ?? sessionCard.guest}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted-foreground">
              {sessionCard.userLabel}
            </span>
            <span className="text-sm font-medium text-foreground">
              {fullName}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted-foreground">
              {sessionCard.roleLabel}
            </span>
            <Badge variant="secondary">{getRoleLabel(user?.role)}</Badge>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted-foreground">
              {sessionCard.societyStatusLabel}
            </span>
            <Badge variant={isSocietyCreated ? "default" : "outline"}>
              {isSocietyCreated
                ? sessionCard.societyReady
                : sessionCard.societyPending}
            </Badge>
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button variant="outline" onClick={signOut}>
            {authContent.signOutLabel}
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{accessCard.title}</CardTitle>
          <CardDescription>{accessCard.description}</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex flex-col gap-3">
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-full" />
            </div>
          ) : (
            <ul className="flex flex-col gap-2">
              {monitoredResources.map((resource) => {
                const allowed = can(resource, "view");
                return (
                  <li
                    key={resource}
                    className="flex items-center justify-between gap-4"
                  >
                    <span className="text-sm text-foreground">
                      {aclContent.resourceLabels[resource]}
                    </span>
                    <Badge variant={allowed ? "default" : "outline"}>
                      {allowed
                        ? aclContent.status.allowed
                        : aclContent.status.denied}
                    </Badge>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>

      <Card className="sm:col-span-2">
        <CardHeader>
          <CardTitle>{notificationCard.title}</CardTitle>
          <CardDescription>{notificationCard.description}</CardDescription>
        </CardHeader>
        <CardFooter className="justify-start">
          <Button
            onClick={() => toast.success(notificationCard.toastMessage)}
          >
            {notificationCard.triggerLabel}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
