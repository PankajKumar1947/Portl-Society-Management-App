import type { Metadata } from "next";
import { downloadMetadata } from "@/content/download";
import { SiteFooter } from "../_components/landing/site-footer";
import { SiteHeader } from "../_components/landing/site-header";
import { DownloadHero } from "./_components/download-hero";
import { InstallSteps } from "./_components/install-steps";
import { PlatformCards } from "./_components/platform-cards";

export const metadata: Metadata = {
  title: downloadMetadata.title,
  description: downloadMetadata.description,
};

export default function DownloadPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <DownloadHero />
        <PlatformCards />
        <InstallSteps />
      </main>
      <SiteFooter />
    </div>
  );
}
