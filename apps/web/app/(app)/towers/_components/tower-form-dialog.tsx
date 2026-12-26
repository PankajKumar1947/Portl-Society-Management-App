"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import {
  useCreateTower,
  useGetMySociety,
  useUpdateTower,
} from "@repo/operations";
import {
  createTowerSchema,
  type CreateTowerBody,
  type Tower,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";

function getTowerDefaults(tower: Tower | null | undefined, societyId: string): CreateTowerBody {
  return {
    societyId: tower?.societyId ?? societyId,
    towerName: tower?.towerName ?? "",
    location: tower?.location ?? "",
    appNumber: tower?.appNumber ?? "",
    totalFloors: tower?.totalFloors ?? undefined,
  };
}

export function TowerFormDialog({
  open,
  onOpenChange,
  tower,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tower?: Tower | null;
}) {
  const isEdit = Boolean(tower);
  const { data: society } = useGetMySociety();
  const societyId = society?.societyId ?? "";

  const { mutate: createTower, isPending: isCreating } = useCreateTower();
  const { mutate: updateTower, isPending: isUpdating } = useUpdateTower(
    tower?.towerId ?? "",
  );
  const isPending = isCreating || isUpdating;

  const methods = useForm<CreateTowerBody>({
    resolver: zodResolver(createTowerSchema) as Resolver<CreateTowerBody>,
    defaultValues: getTowerDefaults(tower, societyId),
  });

  useEffect(() => {
    if (open) {
      methods.reset(getTowerDefaults(tower, societyId));
    }
  }, [open, tower, societyId, methods]);

  const onSubmit = (data: CreateTowerBody) => {
    const payload: CreateTowerBody = {
      ...data,
      societyId: data.societyId || societyId,
    };

    if (isEdit && tower) {
      updateTower(
        {
          towerName: payload.towerName,
          location: payload.location,
          appNumber: payload.appNumber,
          totalFloors: payload.totalFloors,
        },
        {
          onSuccess: () => {
            toast.success("Tower updated.");
            onOpenChange(false);
          },
        },
      );
      return;
    }

    createTower(payload, {
      onSuccess: () => {
        toast.success("Tower created.");
        onOpenChange(false);
      },
    });
  };

  return (
    <BaseModal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit Tower" : "Add Tower"}
      description={
        isEdit
          ? "Update tower name, location, and floor count."
          : "Add a new tower or apartment block to your society."
      }
      size="md"
    >
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
          noValidate
        >
          <FormInput
            name="towerName"
            label="Tower name"
            placeholder="e.g. Tower A or Maple Block"
            required
          />
          <FormInput
            name="location"
            label="Location"
            placeholder="e.g. North Wing, Sector 2"
          />
          <InfoGrid columns={2}>
            <FormInput
              name="appNumber"
              label="Registration number"
              placeholder="e.g. REG-01"
            />
            <FormInput
              name="totalFloors"
              label="Total floors"
              type="number"
              inputMode="numeric"
              placeholder="e.g. 12"
            />
          </InfoGrid>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending
                ? isEdit
                  ? "Saving..."
                  : "Creating..."
                : isEdit
                  ? "Save changes"
                  : "Create tower"}
            </Button>
          </div>
        </form>
      </FormProvider>
    </BaseModal>
  );
}
