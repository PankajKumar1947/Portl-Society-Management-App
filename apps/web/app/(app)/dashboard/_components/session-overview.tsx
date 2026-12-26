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
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { getRoleLabel } from "@/lib/acl";

const resourceLabels: Record<AclResourceName, string> = {
  society: "Society",
  towers: "Towers",
  flats: "Flats",
  residents: "Residents",
  familyMembers: "Family members",
  guards: "Guards",
  visitors: "Visitors",
  amenities: "Amenities",
  notices: "Notices",
  polls: "Polls",
  complaints: "Complaints",
  helpdeskTickets: "Helpdesk",
  media: "Media",
  users: "Users",
  socials: "Socials",
  notifications: "Notifications",
  vehicles: "Vehicles",
};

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

  const fullName = user ? `${user.firstName} ${user.lastName}` : "Guest";

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Session</CardTitle>
          <CardDescription>{user?.email ?? "Guest"}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted-foreground">
              {"Signed in as"}
            </span>
            <span className="text-sm font-medium text-foreground">
              {fullName}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted-foreground">
              {"Role"}
            </span>
            <Badge variant="secondary">{getRoleLabel(user?.role)}</Badge>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted-foreground">
              {"Society setup"}
            </span>
            <Badge variant={isSocietyCreated ? "default" : "outline"}>
              {isSocietyCreated
                ? "Complete"
                : "Pending"}
            </Badge>
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button variant="outline" onClick={signOut}>
            {"Sign out"}
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Access control</CardTitle>
          <CardDescription>Permissions reflect the role returned by the API.</CardDescription>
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
                      {resourceLabels[resource]}
                    </span>
                    <Badge variant={allowed ? "default" : "outline"}>
                      {allowed
                        ? "Allowed"
                        : "Not allowed"}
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
          <CardTitle>Notifications</CardTitle>
          <CardDescription>API errors and confirmations appear as toasts.</CardDescription>
        </CardHeader>
        <CardFooter className="justify-start">
          <Button
            onClick={() => toast.success("Notifications are working.")}
          >
            {"Send a test toast"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
