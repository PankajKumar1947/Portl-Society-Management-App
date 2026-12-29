import brandLogo from "../public/brand/logo.png";
import brandLogoFull from "../public/brand/logo-full.png";
import brandLogoGlow from "../public/brand/logo-glow.png";
import brandLogoText from "../public/brand/logo-text.png";
import brandSplash from "../public/illustrations/brand-splash.png";
import community from "../public/illustrations/community.webp";
import gateCheck from "../public/illustrations/gate-check.png";
import noticesAndPolls from "../public/illustrations/notices-and-polls.png";
import residentHome from "../public/illustrations/resident-home.png";

export const brandAssets = {
  logo: brandLogo,
  logoFull: brandLogoFull,
  logoGlow: brandLogoGlow,
  logoText: brandLogoText,
} as const;

export const illustrations = {
  brandSplash,
  community,
  gateCheck,
  noticesAndPolls,
  residentHome,
} as const;
