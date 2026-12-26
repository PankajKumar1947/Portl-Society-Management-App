import { AclResource, type AclResourceName } from "@repo/schema";

export type DashboardCardItem = {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  summary: string;
  detail: string;
};

export type SidebarIconName =
  | "dashboard"
  | "society"
  | "towers"
  | "residents"
  | "guards"
  | "visitors"
  | "gateLogs"
  | "amenities"
  | "notices"
  | "polls"
  | "socials"
  | "helpdesk"
  | "complaints"
  | "notifications"
  | "settings"
  | "support";

export type DashboardNavItem = {
  title: string;
  url: string;
  iconName: SidebarIconName;
  resource?: AclResourceName;
};

export const dashboardContent = {
  headerTitle: "Dashboard",
  sidebar: {
    brandHref: "/dashboard",
    mainLabel: "Operations",
    communityLabel: "Community",
    userMenu: {
      guestName: "Guest",
      guestEmail: "guest@portl.local",
      fallbackInitials: "PT",
      accountLabel: "Profile",
      accountHref: "/profile",
      notificationsLabel: "Notifications",
      notificationsHref: "/notifications",
      settingsLabel: "Settings",
      settingsHref: "/profile/settings",
      signOutLabel: "Sign out",
    },
    navMain: [
      { title: "Dashboard", url: "/dashboard", iconName: "dashboard" },
      {
        title: "Society",
        url: "/society",
        iconName: "society",
        resource: AclResource.SOCIETY,
      },
      {
        title: "Towers",
        url: "/towers",
        iconName: "towers",
        resource: AclResource.TOWERS,
      },
      {
        title: "Residents",
        url: "/residents",
        iconName: "residents",
        resource: AclResource.RESIDENTS,
      },
      {
        title: "Guards",
        url: "/guards",
        iconName: "guards",
        resource: AclResource.GUARDS,
      },
      {
        title: "Visitors",
        url: "/visitors",
        iconName: "visitors",
        resource: AclResource.VISITORS,
      },
      {
        title: "Gate Logs",
        url: "/visitors/logs",
        iconName: "gateLogs",
        resource: AclResource.VISITORS,
      },
      {
        title: "Amenities",
        url: "/amenities",
        iconName: "amenities",
        resource: AclResource.AMENITIES,
      },
    ] satisfies DashboardNavItem[],
    navCommunity: [
      {
        title: "Notices",
        url: "/notices",
        iconName: "notices",
        resource: AclResource.NOTICES,
      },
      {
        title: "Polls",
        url: "/polls",
        iconName: "polls",
        resource: AclResource.POLLS,
      },
      {
        title: "Socials",
        url: "/socials",
        iconName: "socials",
        resource: AclResource.SOCIALS,
      },
      {
        title: "Helpdesk",
        url: "/helpdesk",
        iconName: "helpdesk",
        resource: AclResource.HELPDESK_TICKETS,
      },
      {
        title: "Complaints",
        url: "/complaints",
        iconName: "complaints",
        resource: AclResource.COMPLAINTS,
      },
    ] satisfies DashboardNavItem[],
    navSecondary: [
      {
        title: "Notifications",
        url: "/notifications",
        iconName: "notifications",
        resource: AclResource.NOTIFICATIONS,
      },
      {
        title: "Settings",
        url: "/profile/settings",
        iconName: "settings",
      },
      {
        title: "Support",
        url: "/profile/support",
        iconName: "support",
      },
    ] satisfies DashboardNavItem[],
  },
  cards: [
    {
      id: "total-revenue",
      label: "Total Revenue",
      value: "$1,250.00",
      trend: "+12.5%",
      trendDirection: "up",
      summary: "Trending up this month",
      detail: "Visitors for the last 6 months",
    },
    {
      id: "new-customers",
      label: "New Customers",
      value: "1,234",
      trend: "-20%",
      trendDirection: "down",
      summary: "Down 20% this period",
      detail: "Acquisition needs attention",
    },
    {
      id: "active-accounts",
      label: "Active Accounts",
      value: "45,678",
      trend: "+12.5%",
      trendDirection: "up",
      summary: "Strong user retention",
      detail: "Engagement exceed targets",
    },
    {
      id: "growth-rate",
      label: "Growth Rate",
      value: "4.5%",
      trend: "+4.5%",
      trendDirection: "up",
      summary: "Steady performance increase",
      detail: "Meets growth projections",
    },
  ] satisfies DashboardCardItem[],
  chart: {
    title: "Total Visitors",
    descriptionLong: "Total for the last 3 months",
    descriptionShort: "Last 3 months",
    selectAriaLabel: "Select a time range",
    ranges: [
      { value: "90d", label: "Last 3 months", days: 90 },
      { value: "30d", label: "Last 30 days", days: 30 },
      { value: "7d", label: "Last 7 days", days: 7 },
    ],
    series: {
      visitorsLabel: "Visitors",
      desktopLabel: "Desktop",
      mobileLabel: "Mobile",
    },
  },
} as const;
