import type { AclResourceName, UserRole } from "@repo/schema";

export const authContent = {
  loading: "Checking your session...",
  signInRequired: "Please sign in to continue.",
  sessionExpired: "Your session has expired. Please sign in again.",
  signOutLabel: "Sign out",
  signedOut: "You have been signed out.",
} as const;

export const roleLabels: Record<UserRole, string> = {
  SUPER_ADMIN: "Super admin",
  ADMIN: "Admin",
  GUARD: "Guard",
  RESIDENTS: "Resident",
};

export const aclContent = {
  actions: {
    view: "View",
    create: "Create",
    update: "Update",
    delete: "Delete",
  },
  status: {
    allowed: "Allowed",
    denied: "Not allowed",
  },
  loading: "Loading permissions...",
  unavailable: "Permissions load after you sign in.",
  resourceLabels: {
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
  } satisfies Record<AclResourceName, string>,
} as const;

export const dashboardPlaceholderContent = {
  title: "Your workspace is ready",
  description:
    "Session persistence, automatic token refresh, access control, and notifications are connected.",
  sessionCard: {
    title: "Session",
    userLabel: "Signed in as",
    roleLabel: "Role",
    societyStatusLabel: "Society setup",
    societyReady: "Complete",
    societyPending: "Pending",
    guest: "Guest",
  },
  accessCard: {
    title: "Access control",
    description: "Permissions reflect the role returned by the API.",
  },
  notificationCard: {
    title: "Notifications",
    description: "API errors and confirmations appear as toasts.",
    triggerLabel: "Send a test toast",
    toastMessage: "Notifications are working.",
  },
} as const;
