import type { Metadata } from "next";
import { SocialsFeed } from "./_components/socials-feed";

export const metadata: Metadata = {
  title: "Socials · portl",
  description: "Connect with neighbors, share community updates, and join discussions.",
};

export default function SocialsPage() {
  return <SocialsFeed />;
}
