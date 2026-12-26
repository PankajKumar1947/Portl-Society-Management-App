export type DashboardCardItem = {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  summary: string;
  detail: string;
};

export type DashboardNavItem = {
  title: string;
  url: string;
  iconName:
    | "dashboard"
    | "lifecycle"
    | "analytics"
    | "projects"
    | "team"
    | "settings"
    | "help"
    | "search";
};

export type DashboardDocumentItem = {
  name: string;
  url: string;
  iconName: "database" | "reports" | "word";
};

export const dashboardContent = {
  headerTitle: "Dashboard",
  sidebar: {
    brandHref: "/dashboard",
    quickCreateLabel: "Quick Create",
    inboxLabel: "Inbox",
    documentsLabel: "Documents",
    moreLabel: "More",
    documentActions: {
      moreSrLabel: "More",
      openLabel: "Open",
      shareLabel: "Share",
      deleteLabel: "Delete",
    },
    userMenu: {
      guestName: "Guest",
      guestEmail: "guest@portl.local",
      fallbackInitials: "PT",
      accountLabel: "Account",
      billingLabel: "Billing",
      notificationsLabel: "Notifications",
      signOutLabel: "Sign out",
    },
    navMain: [
      { title: "Dashboard", url: "/dashboard", iconName: "dashboard" },
      { title: "Lifecycle", url: "#lifecycle", iconName: "lifecycle" },
      { title: "Analytics", url: "#analytics", iconName: "analytics" },
      { title: "Projects", url: "#projects", iconName: "projects" },
      { title: "Team", url: "#team", iconName: "team" },
    ] satisfies DashboardNavItem[],
    navSecondary: [
      { title: "Settings", url: "#settings", iconName: "settings" },
      { title: "Get Help", url: "#help", iconName: "help" },
      { title: "Search", url: "#search", iconName: "search" },
    ] satisfies DashboardNavItem[],
    documents: [
      { name: "Data Library", url: "#data-library", iconName: "database" },
      { name: "Reports", url: "#reports", iconName: "reports" },
      { name: "Word Assistant", url: "#word-assistant", iconName: "word" },
    ] satisfies DashboardDocumentItem[],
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
