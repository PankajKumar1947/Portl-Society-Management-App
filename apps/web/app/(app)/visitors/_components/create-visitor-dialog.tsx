"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import {
  useCreateVisitor,
  useGetFlats,
  useGetTowers,
} from "@repo/operations";
import {
  AclResource,
  createVisitorSchema,
  PURPOSE_OPTIONS,
  VISITOR_TYPE,
  VISITOR_TYPE_OPTIONS,
  type CreateVisitorBody,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormDatePicker, FormInput, FormSelect, FormSwitch } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";
import { useAppAccessControl } from "@/hooks/use-app-access-control";

type VisitorFormValues = CreateVisitorBody & {
  towerId?: string;
};

export function CreateVisitorDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const { can, isResident } = useAppAccessControl();
  const canViewTower = can(AclResource.TOWERS, "view");
  const canViewFlat = can(AclResource.FLATS, "view");

  const { mutate: createVisitor, isPending } = useCreateVisitor();
  const { data: towers = [] } = useGetTowers({ enabled: canViewTower });
  const [selectedTowerId, setSelectedTowerId] = useState("");
  const { data: flats = [] } = useGetFlats(selectedTowerId, {
    enabled: Boolean(selectedTowerId) && canViewFlat,
  });

  const methods = useForm<VisitorFormValues>({
    resolver: zodResolver(createVisitorSchema) as Resolver<VisitorFormValues>,
    defaultValues: {
      type: VISITOR_TYPE.GUEST,
      name: "",
      mobile: "",
      purpose: "personal",
      flatId: "",
      validFrom: "",
      validTo: "",
      preApprove: true,
      towerId: "",
    },
  });

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      methods.reset();
      setSelectedTowerId("");
    }
    onOpenChange(nextOpen);
  };

  const towerOptions = towers.map((tower) => ({
    label: tower.towerName,
    value: tower.towerId,
  }));

  const flatOptions = flats.map((flat) => ({
    label: flat.flatNumber.toLowerCase().startsWith("flat")
      ? flat.flatNumber
      : `Flat ${flat.flatNumber}`,
    value: flat.flatId,
  }));

  const onSubmit = (data: VisitorFormValues) => {
    createVisitor(
      {
        name: data.name,
        mobile: data.mobile,
        type: data.type,
        purpose: data.purpose || undefined,
        flatId: canViewFlat && data.flatId ? data.flatId : undefined,
        validFrom: data.validFrom
          ? new Date(data.validFrom).toISOString()
          : undefined,
        validTo: data.validTo
          ? new Date(data.validTo).toISOString()
          : undefined,
        preApprove: isResident ? Boolean(data.preApprove) : false,
      },
      {
        onSuccess: (res) => {
          toast.success("Visitor pass created.");
          handleOpenChange(false);
          router.push(`/visitors/${res.data.logId}`);
        },
      },
    );
  };

  return (
    <BaseModal
      open={open}
      onOpenChange={handleOpenChange}
      title="Create Visitor Pass"
      description="Invite a guest or pre-approve a delivery or service visit."
      size="lg"
    >
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
          noValidate
        >
          <InfoGrid columns={2}>
            <FormSelect
              name="type"
              label="Visitor type"
              options={VISITOR_TYPE_OPTIONS}
              required
            />
            <FormSelect
              name="purpose"
              label="Purpose of visit"
              placeholder="Select purpose"
              options={PURPOSE_OPTIONS}
            />
          </InfoGrid>

          <InfoGrid columns={2}>
            <FormInput
              name="name"
              label="Visitor name"
              placeholder="e.g. Amazon Delivery or Rahul"
              required
            />
            <FormInput
              name="mobile"
              label="Mobile number"
              type="tel"
              inputMode="numeric"
              placeholder="10-digit mobile number"
              required
            />
          </InfoGrid>

          {canViewTower && canViewFlat ? (
            <InfoGrid columns={2}>
              <FormSelect
                name="towerId"
                label="Tower"
                placeholder="Select tower"
                options={towerOptions}
                parseValue={(value) => {
                  setSelectedTowerId(value);
                  methods.setValue("flatId", "");
                  return value;
                }}
              />
              <FormSelect
                name="flatId"
                label="Flat"
                placeholder={
                  selectedTowerId ? "Select flat" : "Select a tower first"
                }
                options={flatOptions}
                disabled={!selectedTowerId}
              />
            </InfoGrid>
          ) : null}

          <InfoGrid columns={2}>
            <FormDatePicker
              name="validFrom"
              label="Valid from"
              placeholder="Select start date & time"
              includeTime
            />
            <FormDatePicker
              name="validTo"
              label="Valid until"
              placeholder="Select end date & time"
              includeTime
            />
          </InfoGrid>

          {isResident ? (
            <FormSwitch
              name="preApprove"
              label="Pre-approve entry"
              description="Allow immediate gate entry with the generated pass code."
            />
          ) : null}

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Creating..." : "Create pass"}
            </Button>
          </div>
        </form>
      </FormProvider>
    </BaseModal>
  );
}
