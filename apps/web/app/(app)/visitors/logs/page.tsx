import type { Metadata } from "next";
import { VisitorLogsList } from "../_components/visitor-logs-list";

export const metadata: Metadata = {
  title: "Gate Logs · portl",
  description: "Chronological audit trail of visitor and resident gate entry and exit scans.",
};

export default function VisitorLogsPage() {
  return <VisitorLogsList />;
}
