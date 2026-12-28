import type { Metadata } from "next";
import { PollsList } from "./_components/polls-list";

export const metadata: Metadata = {
  title: "Polls · portl",
  description: "Create society polls, collect votes from residents and guards, and review results.",
};

export default function PollsPage() {
  return <PollsList />;
}
