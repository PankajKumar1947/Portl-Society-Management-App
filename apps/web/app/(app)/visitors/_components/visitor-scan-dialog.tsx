"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRightIcon, CheckCircle2Icon, RotateCcwIcon } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { useScanPassCode } from "@repo/operations";
import {
  SCAN_DIRECTION,
  SCAN_DIRECTIONS,
  VISITOR_TYPE_OPTIONS,
  type ScanDirection,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput, FormSelect } from "@/components/form";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const scanPassSchema = z.object({
  direction: z.enum(SCAN_DIRECTIONS),
  passCode: z.string().trim().min(1, "Pass code is required"),
});

type ScanPassFormValues = z.infer<typeof scanPassSchema>;

const DIRECTION_OPTIONS = [
  { label: "Gate Entry", value: SCAN_DIRECTION.ENTRY },
  { label: "Gate Exit", value: SCAN_DIRECTION.EXIT },
] as const;

type ScanResult = {
  logId: string;
  name: string;
  type: string;
  status: string;
  direction: ScanDirection;
};

export function VisitorScanDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [result, setResult] = useState<ScanResult | null>(null);
  const { mutate: scanPass, isPending } = useScanPassCode();

  const methods = useForm<ScanPassFormValues>({
    resolver: zodResolver(scanPassSchema),
    defaultValues: {
      direction: SCAN_DIRECTION.ENTRY,
      passCode: "",
    },
  });

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      methods.reset({
        direction: SCAN_DIRECTION.ENTRY,
        passCode: "",
      });
      setResult(null);
    }
    onOpenChange(nextOpen);
  };

  const onSubmit = (data: ScanPassFormValues) => {
    scanPass(
      { passCode: data.passCode, type: data.direction },
      {
        onSuccess: (res) => {
          toast.success(
            data.direction === SCAN_DIRECTION.ENTRY
              ? "Entry recorded."
              : "Exit recorded.",
          );
          setResult({
            logId: res.data?.logId ?? "",
            name: res.data?.name ?? "Visitor",
            type: res.data?.type ?? "guest",
            status: res.data?.status ?? "approved",
            direction: data.direction,
          });
        },
      },
    );
  };

  const handleReset = () => {
    methods.reset({
      direction: methods.getValues("direction"),
      passCode: "",
    });
    setResult(null);
  };

  return (
    <BaseModal
      open={open}
      onOpenChange={handleOpenChange}
      title="Scan Gate Pass"
      description="Select scan direction and enter the visitor or resident pass code."
      size="md"
    >
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
          noValidate
        >
          <InfoGrid columns={2}>
            <FormSelect
              name="direction"
              label="Direction"
              options={DIRECTION_OPTIONS}
              required
            />
            <FormInput
              name="passCode"
              label="Pass code"
              placeholder="e.g. VP16484940"
              className="font-mono"
              required
            />
          </InfoGrid>

          <div className="flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Verifying..." : "Verify pass"}
            </Button>
          </div>
        </form>
      </FormProvider>

      {result ? (
        <InfoSection
          title="Scan Verified"
          description="Pass verified and gate log updated."
          icon={<CheckCircle2Icon className="size-4" />}
          variant="accent"
          actions={
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleReset}
            >
              <RotateCcwIcon className="size-3.5" />
              <span>Scan next</span>
            </Button>
          }
          footer={
            result.logId ? (
              <Button
                variant="outline"
                size="sm"
                nativeButton={false}
                onClick={() => handleOpenChange(false)}
                render={<Link href={`/visitors/${result.logId}`} />}
              >
                <span>View pass</span>
                <ArrowRightIcon className="size-3.5" />
              </Button>
            ) : null
          }
        >
          <InfoGrid columns={2}>
            <InfoField variant="card" label="Visitor" value={result.name} />
            <InfoField
              variant="card"
              label="Type"
              value={
                VISITOR_TYPE_OPTIONS.find((opt) => opt.value === result.type)
                  ?.label ?? result.type.replace(/_/g, " ")
              }
            />
            <InfoField
              variant="card"
              label="Direction"
              value={
                <Badge variant="default">
                  {result.direction.toUpperCase()}
                </Badge>
              }
            />
            <InfoField
              variant="card"
              label="Status"
              value={<Badge variant="secondary">{result.status}</Badge>}
            />
          </InfoGrid>
        </InfoSection>
      ) : null}
    </BaseModal>
  );
}
