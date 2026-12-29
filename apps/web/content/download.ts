const DEFAULT_RELEASE_URL =
  "https://github.com/PankajKumar1947/Portl-Society-Management-App/releases/latest";

export const downloadMetadata = {
  title: "Download Portl App — Android & iOS",
  description:
    "Download the Portl mobile app for residents, security guards, and society admins. Approve visitors, pay dues, and stay updated on the go.",
} as const;

export const downloadLinks = {
  androidApk: process.env.NEXT_PUBLIC_ANDROID_APK_URL || DEFAULT_RELEASE_URL,
  playStore: process.env.NEXT_PUBLIC_PLAY_STORE_URL || "",
  iosApp: process.env.NEXT_PUBLIC_IOS_APP_URL || "",
  releases: DEFAULT_RELEASE_URL,
} as const;

export const downloadHeroContent = {
  badge: "Mobile app · v1.0.0",
  titleStart: "Your society,",
  titleHighlight: "in your pocket.",
  description:
    "Get instant visitor approval alerts, QR gate passes, amenity bookings, and society notices on your phone.",
  primaryCta: {
    label: "Download Android APK",
    href: downloadLinks.androidApk,
  },
  secondaryCta: {
    label: "Open web app",
    href: "/login",
  },
  metaNote: "Android 8.0+ · Free for residents, guards & admins",
  previewAlt: "Portl mobile app launch screen",
  previewBadge: "v1.0.0 · Ready to install",
} as const;

export const platformCardsContent = {
  title: "Built for every phone at the gate and at home",
  description:
    "Install the native Android app directly, or access Portl from any mobile or desktop browser.",
  platforms: [
    {
      key: "android",
      name: "Android",
      status: "Available now",
      summary:
        "Direct APK download for residents, guards, and society admins. Works on Android 8.0 and above.",
      details: ["Version 1.0.0", "Package: com.pankajkry.portl"],
      ctaLabel: "Download APK",
      href: downloadLinks.androidApk,
      external: true,
      available: true,
    },
    {
      key: "ios",
      name: "iOS",
      status: downloadLinks.iosApp ? "Available now" : "Coming soon",
      summary: downloadLinks.iosApp
        ? "Install Portl on iPhone and iPad via the App Store or TestFlight."
        : "The iOS App Store build is in review. iPhone users can sign in using the web app in the meantime.",
      details: ["iOS 15.0+", "iPhone & iPad"],
      ctaLabel: downloadLinks.iosApp ? "Get iOS app" : "Use web app on iOS",
      href: downloadLinks.iosApp || "/login",
      external: Boolean(downloadLinks.iosApp),
      available: Boolean(downloadLinks.iosApp),
    },
    {
      key: "web",
      name: "Web Portal",
      status: "Always available",
      summary:
        "Full society dashboard for admins, residents, and guards—no installation required.",
      details: ["Desktop & mobile browser", "Real-time sync"],
      ctaLabel: "Sign in on web",
      href: "/login",
      external: false,
      available: true,
    },
  ],
} as const;

export const installStepsContent = {
  title: "Install the Android APK in 3 steps",
  description:
    "Installing directly from the APK takes under a minute and gives you the latest release immediately.",
  steps: [
    {
      step: "1",
      title: "Download the APK",
      description:
        "Tap “Download Android APK” above to save the installer file to your phone.",
    },
    {
      step: "2",
      title: "Allow installation",
      description:
        "Open the downloaded file and allow your browser to install apps when prompted.",
    },
    {
      step: "3",
      title: "Sign in to your society",
      description:
        "Open Portl and sign in with your registered email and password.",
    },
  ],
} as const;
