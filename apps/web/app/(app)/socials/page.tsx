import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { SocialsFeed } from "./_components/socials-feed";

export const metadata: Metadata = {
  title: "Socials · portl",
  description: "Connect with neighbors, share community updates, and join discussions.",
};

export default function SocialsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Socials"
        description="Connect with neighbors, share community updates, and join discussions."
      />
      <SocialsFeed />
    </div>
  );
}
