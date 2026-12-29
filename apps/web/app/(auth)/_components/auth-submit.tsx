import { ArrowRight, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

type AuthSubmitProps = {
  pending: boolean;
  pendingLabel: string;
  children: string;
};

export function AuthSubmit({
  pending,
  pendingLabel,
  children,
}: AuthSubmitProps) {
  return (
    <Button
      type="submit"
      size="lg"
      disabled={pending}
      aria-busy={pending}
      className="mt-2 h-12 w-full rounded-full text-base font-semibold"
    >
      {pending ? pendingLabel : children}
      {pending ? (
        <LoaderCircle className="size-5 motion-safe:animate-spin" />
      ) : (
        <ArrowRight className="size-5" />
      )}
    </Button>
  );
}
