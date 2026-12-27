"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BellIcon,
  Building2Icon,
  BuildingIcon,
  CalendarCheckIcon,
  CircleHelpIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  LifeBuoyIcon,
  MegaphoneIcon,
  MessageSquareIcon,
  Settings2Icon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  UserCheckIcon,
  UsersIcon,
  VoteIcon,
} from "lucide-react";
import { brandAssets } from "@/lib/assets";
import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import { useAuth } from "@/components/providers/auth-provider";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";
import {
  dashboardContent,
  type DashboardNavItem,
  type SidebarIconName,
} from "@/content/dashboard";
import { sharedContent } from "@/content/landing";
import { useAppAccessControl } from "@/hooks/use-app-access-control";

const sidebarIcons: Record<SidebarIconName, React.ReactNode> = {
  dashboard: <LayoutDashboardIcon />,
  society: <Building2Icon />,
  towers: <BuildingIcon />,
  residents: <UsersIcon />,
  guards: <ShieldCheckIcon />,
  visitors: <UserCheckIcon />,
  gateLogs: <FileTextIcon />,
  amenities: <CalendarCheckIcon />,
  notices: <MegaphoneIcon />,
  polls: <VoteIcon />,
  socials: <MessageSquareIcon />,
  helpdesk: <LifeBuoyIcon />,
  complaints: <ShieldAlertIcon />,
  notifications: <BellIcon />,
  settings: <Settings2Icon />,
  support: <CircleHelpIcon />,
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const { isLoading: isAclLoading, can } = useAppAccessControl();
  const { sidebar } = dashboardContent;

  const mapNavItems = (items: readonly DashboardNavItem[]) =>
    items
      .filter(
        (item) =>
          !item.resource || isAclLoading || can(item.resource, "view"),
      )
      .map((item) => ({
        title: item.title,
        url: item.url,
        icon: sidebarIcons[item.iconName],
        isActive:
          pathname === item.url ||
          (item.url !== "/dashboard" &&
            pathname.startsWith(`${item.url}/`) &&
            !items.some(
              (other) =>
                other.url !== item.url &&
                other.url.length > item.url.length &&
                (pathname === other.url ||
                  pathname.startsWith(`${other.url}/`)),
            )),
      }));

  const fullName = user
    ? `${user.firstName} ${user.lastName}`.trim()
    : sidebar.userMenu.guestName;
  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase() ||
      sidebar.userMenu.fallbackInitials
    : sidebar.userMenu.fallbackInitials;

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader className="pt-0">
        <Link
          href={sidebar.brandHref}
          className="flex items-center gap-2.5 rounded-lg px-0.5 py-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image
            src={brandAssets.logo}
            alt=""
            width={40}
            height={40}
            className="size-10"
          />
          <Image
            src={brandAssets.logoText}
            alt={sharedContent.brandName}
            className="h-8 w-auto"
          />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <NavMain
          label={sidebar.mainLabel}
          items={mapNavItems(sidebar.navMain)}
        />
        <NavMain
          label={sidebar.communityLabel}
          items={mapNavItems(sidebar.navCommunity)}
        />
        <NavSecondary
          items={mapNavItems(sidebar.navSecondary)}
          className="mt-auto"
        />
      </SidebarContent>
      <SidebarFooter>
        <NavUser
          user={{
            name: fullName,
            email: user?.email ?? sidebar.userMenu.guestEmail,
            initials,
          }}
          labels={sidebar.userMenu}
          onSignOut={signOut}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
