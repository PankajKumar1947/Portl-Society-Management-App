export const siteMetadata = {
  title: "Portl — Society Management Platform",
  description:
    "Portl is a mobile-first society management platform that digitizes conversations at the gate and WhatsApp groups into a seamless, role-aware experience.",
} as const;

export const sharedContent = {
  brandName: "portl",
  homeAria: "Portl home",
} as const;

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Roles", href: "#roles" },
  { label: "Community", href: "#community" },
] as const;

export const headerContent = {
  primaryNavAria: "Primary",
  mobileNavAria: "Mobile",
  menuOpenLabel: "Open menu",
  menuCloseLabel: "Close menu",
  ctaLabel: "Get the app",
  ctaHref: "#get-app",
} as const;

export const heroContent = {
  badge: "Your community. One app.",
  titleStart: "The gate calls",
  titleHighlight: "stop here.",
  description:
    "Portl moves visitor approvals, notices, amenity bookings, and complaints out of paper registers and WhatsApp threads into one role-aware app for residents, guards, and society admins.",
  primaryCta: { label: "See how it works", href: "#roles" },
  secondaryCta: { label: "Explore features", href: "#features" },
  stats: [
    { value: "< 30s", label: "Visitor approval time" },
    { value: "100%", label: "Ticket transparency" },
    { value: "Paperless", label: "Gate log audit trails" },
  ],
} as const;

export const gateDemoContent = {
  imageAlt: "A resident using the Portl app at home",
  liveLabel: "Gate 1 · Live",
  passLabel: "Pass scanned",
  requestLabel: "Visitor request · Gate 1",
  visitorName: "Amazon delivery",
  sentTo: "Sent to A-402 · Sunita",
  waitingLabel: "Waiting",
  approveLabel: "Approve entry",
  denyLabel: "Deny",
  helper: "Most requests are answered in under 30 seconds.",
  approvedTitle: "Entry approved",
  approvedHeading: "Gate opened for Amazon delivery",
  approvedDetail: "Logged at Gate 1 · Pass visible to guard",
  deniedTitle: "Entry declined",
  deniedHeading: "Guard has been notified",
  deniedDetail: "The visitor will not be allowed inside.",
  replayLabel: "Replay request",
} as const;

export const featuresContent = {
  ticker: [
    "Visitor approvals",
    "QR passes",
    "Guard terminal",
    "Amenity booking",
    "Notice board",
    "Polls",
    "Helpdesk",
    "Maintenance dues",
  ],
  title: "Everything your society runs on, in one place.",
  description:
    "Three connected experiences share one live source of truth — so the gate, the resident, and the committee always see the same thing.",
  visitor: {
    title: "Visitor management",
    description:
      "A guard registers a visitor, the flat gets a live request, and the decision lands back at the gate in seconds. Every entry and exit leaves an audit trail.",
    badge: "Under 30 seconds",
    steps: [
      { role: "Gate 1", label: "Guard registers" },
      { role: "Flat A-402", label: "Resident approves" },
      { role: "Entry logged", label: "Gate opens" },
    ],
  },
  guard: {
    title: "Guard dashboard",
    description:
      "Giant tap targets, instant flat lookup, QR scanning, and live visitor counters built for a busy gate.",
    imageAlt: "A security guard checking a visitor at the society gate",
    chip: "Walk-in registered · 8s",
  },
  resident: {
    title: "Resident hub",
    description:
      "One home screen for approvals, dues, bookings, notices, and complaints — without digging through chat threads.",
    tiles: [
      { key: "visitors", label: "Visitors" },
      { key: "amenities", label: "Amenities" },
      { key: "notices", label: "Notices" },
      { key: "helpdesk", label: "Helpdesk" },
    ],
  },
  amenity: {
    title: "Amenity booking",
    description:
      "Set hours, capacity, and slot lengths. Residents pick a real-time slot and admins verify the fee.",
    name: "Swimming pool",
    status: "Confirmed",
    slotLabel: "Tomorrow · 7:00 – 8:00 AM",
    slots: ["6:00", "7:00", "8:00", "9:00"],
    selectedSlot: "7:00",
  },
  helpdesk: {
    title: "Helpdesk & complaints",
    description:
      "Snap a photo, pick a category, and track every ticket from raised to resolved with comments along the way.",
    steps: ["Raised", "Assigned", "Resolved"],
  },
  notices: {
    title: "Notice board & polls",
    description:
      "Broadcast updates to residents, guards, or everyone. Run polls that replace noisy WhatsApp voting lists and settle decisions in one place.",
    pollQuestion: "Organize a community event?",
    options: [
      { key: "yes", label: "Yes", percentage: 72 },
      { key: "no", label: "No", percentage: 28 },
    ],
  },
  footnote: "Live status shared across all three roles.",
} as const;

export const rolesSectionContent = {
  title: "Everyone sees the part of the society that matters to them.",
  description:
    "Portl adapts its workspace, permissions, and shortcuts to who is holding the phone — while keeping one shared, live record behind it.",
  tablistAria: "Choose a role",
  tabs: [
    {
      id: "resident",
      label: "Resident",
      title: "The whole society in your pocket.",
      description:
        "Approve visitors, book amenities, pay dues, and raise issues without hunting through group chats or missed calls.",
      points: [
        "Instant visitor approvals and pre-approved guest passes",
        "Real-time amenity calendars with slot booking",
        "Maintenance dues, notices, polls, and helpdesk in one feed",
      ],
      footnote: "Expo · React Native · Push notifications",
    },
    {
      id: "guard",
      label: "Security guard",
      title: "Built for the gate, not the back office.",
      description:
        "Giant tap targets, flat lookup, and QR scanning that stay fast in sunlight, rush hour, and shift change.",
      points: [
        "Register walk-ins and ping the right flat in seconds",
        "Scan guest QR passes and verify pre-approvals",
        "Live counters and automatic entry/exit audit logs",
      ],
      footnote: "QR scanner · Live counters · Audit trail",
    },
    {
      id: "admin",
      label: "Society admin",
      title: "Every tower, ticket, and notice under control.",
      description:
        "A single operations centre for residents, staff, amenities, billing, and community decisions.",
      points: [
        "Manage towers, flats, residents, guards, and staff",
        "Assign and resolve helpdesk tickets with full history",
        "Broadcast notices, run polls, and audit every visitor entry",
      ],
      footnote: "Role-based access · Shared live data",
    },
  ],
  visuals: {
    resident: {
      greeting: "Good morning,",
      name: "Sunita",
      tiles: [
        { key: "visitors", label: "Visitors", badge: "2" },
        { key: "amenities", label: "Amenities" },
        { key: "notices", label: "Notices" },
        { key: "helpdesk", label: "Helpdesk" },
        { key: "polls", label: "Polls" },
        { key: "payments", label: "Payments" },
      ],
      maintenance: {
        title: "Maintenance due",
        detail: "July · ₹4,500",
        action: "Pay",
      },
      booking: {
        title: "Swimming pool",
        detail: "Tomorrow · 7:00 – 8:00 AM",
        status: "Confirmed",
      },
    },
    guard: {
      gateName: "Gate 1 · Main gate",
      shiftLabel: "On shift · Live",
      stats: [
        { label: "Visitors inside", value: "14" },
        { label: "Pending invites", value: "3" },
      ],
      primaryAction: {
        title: "Register walk-in",
        subtitle: "Flat lookup in two taps",
      },
      actions: [
        { key: "scan", label: "Scan QR pass" },
        { key: "exit", label: "Log exit" },
      ],
      searchPlaceholder: "Search tower or flat...",
    },
    admin: {
      panelTitle: "Operations centre",
      societyName: "Green Valley Society",
      roleLabel: "Admin",
      stats: [
        { label: "Flats", value: "248" },
        { label: "Open tickets", value: "12" },
        { label: "Notices", value: "4" },
      ],
      columns: ["Flat", "Resident", "Status"],
      rows: [
        { flat: "A-402", resident: "Pankaj Kumar", status: "Active" },
        { flat: "B-102", resident: "Sunita Sharma", status: "Pending" },
        { flat: "C-309", resident: "Rohan Verma", status: "Active" },
      ],
      syncedLabel: "Visitor logs synced · 14 inside right now",
    },
  },
} as const;

export const communitySectionContent = {
  imageAlt: "Residents reading a society notice and poll in the Portl app",
  badge: "Notice delivered to 240 residents",
  title: "Notices that get read. Decisions everyone can see.",
  description:
    "The group chat is great for hellos, not for society operations. Portl gives every announcement, vote, and complaint a clear home — with a record of who has seen it and what happens next.",
  features: [
    {
      key: "notices",
      title: "Targeted notices",
      description:
        "Send updates to residents, guards, or everyone. No forwarding chains, no missed messages.",
    },
    {
      key: "polls",
      title: "Polls without the noise",
      description:
        "Clear options, live percentages, and a result the whole society can trust.",
    },
    {
      key: "helpdesk",
      title: "Helpdesk that closes the loop",
      description:
        "Photos, categories, assigned staff, status updates, and comments on every ticket.",
    },
  ],
} as const;

export const ctaSectionContent = {
  tagline: "Your community. One app.",
  title: "Bring your society into one place.",
  description:
    "Replace paper registers, missed gate calls, and scattered group chats with one calm, role-aware app for everyone on the campus.",
  primaryCta: { label: "Explore features", href: "#features" },
  secondaryCta: {
    label: "View source",
    href: "https://github.com/PankajKumar1947/Portl-Society-Management-App",
  },
  imageAlt:
    "Portl app launch screen with the Portl logo and community buildings",
} as const;

export const footerContent = {
  navAria: "Footer",
  copyright: "© 2026 Portl. Society management, simplified.",
} as const;
