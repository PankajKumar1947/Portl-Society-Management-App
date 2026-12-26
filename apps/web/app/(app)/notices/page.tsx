import { PageHeader } from "@/components/page-header";
import { NoticesList } from "./_components/notices-list";

export default function NoticesPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Notices"
        description="Create, publish, and manage society announcements for residents and guards."
      />
      <NoticesList />
    </div>
  );
}
