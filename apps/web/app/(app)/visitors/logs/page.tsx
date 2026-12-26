import { PageHeader } from "@/components/page-header";
import { VisitorLogsList } from "../_components/visitor-logs-list";

export default function VisitorLogsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Gate Logs"
        description="Chronological audit trail of visitor and resident gate entry and exit scans."
      />
      <VisitorLogsList />
    </div>
  );
}
