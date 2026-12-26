import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PageHeader({
  title,
  description,
  backHref,
  backLabel,
  actions,
}: {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-1">
        {backHref && backLabel ? (
          <div>
            <Button
              variant="ghost"
              size="sm"
              className="-ml-2.5 text-muted-foreground"
              render={<Link href={backHref} />}
            >
              <ArrowLeftIcon className="size-4" />
              <span>{backLabel}</span>
            </Button>
          </div>
        ) : null}
        <h2 className="font-heading text-2xl font-bold text-ink">{title}</h2>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
    </div>
  );
}
