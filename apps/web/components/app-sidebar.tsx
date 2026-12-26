"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChartBarIcon,
  CircleHelpIcon,
  CommandIcon,
  DatabaseIcon,
  FileChartColumnIcon,
  FileIcon,
  FolderIcon,
  LayoutDashboardIcon,
  ListIcon,
  SearchIcon,
  Settings2Icon,
  UsersIcon,
} from "lucide-react";
import { NavDocuments } from "@/components/nav-documents";
import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import { useAuth } from "@/components/providers/auth-provider";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  dashboardContent,
  type DashboardDocumentItem,
  type DashboardNavItem,
} from "@/content/dashboard";
import { sharedContent } from "@/content/landing";

const navIcons: Record<DashboardNavItem["iconName"], React.ReactNode> = {
  dashboard: <LayoutDashboardIcon />,
  lifecycle: <ListIcon />,
  analytics: <ChartBarIcon />,
  projects: <FolderIcon />,
  team: <UsersIcon />,
  settings: <Settings2Icon />,
  help: <CircleHelpIcon />,
  search: <SearchIcon />,
};

const documentIcons: Record<DashboardDocumentItem["iconName"], React.ReactNode> =
  {
    database: <DatabaseIcon />,
    reports: <FileChartColumnIcon />,
    word: <FileIcon />,
  };

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user, signOut } = useAuth();
  const { sidebar } = dashboardContent;

  const fullName = user
    ? `${user.firstName} ${user.lastName}`.trim()
    : sidebar.userMenu.guestName;
  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase() ||
      sidebar.userMenu.fallbackInitials
    : sidebar.userMenu.fallbackInitials;

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<Link href={sidebar.brandHref} />}
            >
              <CommandIcon className="size-5!" />
              <span className="text-base font-semibold">
                {sharedContent.brandName}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain
          quickCreateLabel={sidebar.quickCreateLabel}
          inboxLabel={sidebar.inboxLabel}
          items={sidebar.navMain.map((item) => ({
            title: item.title,
            url: item.url,
            icon: navIcons[item.iconName],
          }))}
        />
        <NavDocuments
          label={sidebar.documentsLabel}
          moreLabel={sidebar.moreLabel}
          actions={sidebar.documentActions}
          items={sidebar.documents.map((item) => ({
            name: item.name,
            url: item.url,
            icon: documentIcons[item.iconName],
          }))}
        />
        <NavSecondary
          items={sidebar.navSecondary.map((item) => ({
            title: item.title,
            url: item.url,
            icon: navIcons[item.iconName],
          }))}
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
