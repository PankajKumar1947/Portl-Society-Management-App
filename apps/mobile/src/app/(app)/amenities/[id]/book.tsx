import React, { useState, useMemo } from "react";
import { View, StyleSheet, ScrollView, Text, TouchableOpacity, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { formatDate } from "@/utils/date";
import { theme, Routes } from "@/constants";
import { ScreenHeader } from "@/components/ui/screen-header";
import { HorizontalCalendar } from "@/components/ui/horizontal-calendar";
import { Button } from "@/components/ui/button";
import { SafeAreaView } from "react-native-safe-area-context";
import { Modal } from "@/components/ui/modal";
import { useGetAmenityDetail, useGetAmenityBookingsByAmenity, useCreateAmenityBooking } from "@repo/operations";
import Loading from "@/components/ui/loading";

export default function BookAmenityScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const { data: amenity, isLoading: loadingAmenity } = useGetAmenityDetail(id || "");
  const { data: bookings = [], isLoading: loadingBookings } = useGetAmenityBookingsByAmenity(id || "");
  const { mutate: createBooking, isPending: isBooking } = useCreateAmenityBooking();

  const dayOfWeek = selectedDate.getDay();
  const operatingHour = useMemo(() => {
    return amenity?.openHours?.find((oh) => oh.dayOfWeek === dayOfWeek);
  }, [amenity, dayOfWeek]);

  const slots = useMemo(() => {
    if (!amenity || !operatingHour || operatingHour.isClosed) return [];

    const slotsList: { id: string; startTime: Date; endTime: Date; label: string; isBooked: boolean }[] = [];
    const durationMin = amenity.bookingDuration || 180; // default 3 hours

    const [openH, openM] = operatingHour.openTime.split(":").map(Number);
    const [closeH, closeM] = operatingHour.closeTime.split(":").map(Number);

    let current = new Date(selectedDate);
    current.setHours(openH, openM, 0, 0);

    const limit = new Date(selectedDate);
    limit.setHours(closeH, closeM, 0, 0);

    let index = 0;
    while (current.getTime() + durationMin * 60 * 1000 <= limit.getTime()) {
      const start = new Date(current);
      const end = new Date(current.getTime() + durationMin * 60 * 1000);

      const label = `${formatDate(start, "time")} – ${formatDate(end, "time")}`;

      // Calculate active bookings overlapping this slot
      const overlapping = bookings.filter((b) => {
        if (b.status === "CANCELLED") return false;
        const bStart = new Date(b.startTime);
        const bEnd = new Date(b.endTime);
        return bStart < end && bEnd > start;
      });

      const totalAttendees = overlapping.reduce((sum, b) => sum + b.attendeesCount, 0);
      const isBooked = totalAttendees + 1 > amenity.capacity;

      slotsList.push({
        id: String(index++),
        startTime: start,
        endTime: end,
        label,
        isBooked,
      });

      current = new Date(current.getTime() + durationMin * 60 * 1000);
    }

    return slotsList;
  }, [amenity, operatingHour, selectedDate, bookings]);

  const handleContinue = () => {
    if (!selectedSlot) return;
    setConfirmVisible(true);
  };

  const executeBooking = () => {
    setConfirmVisible(false);
    const slot = slots.find((s) => s.id === selectedSlot);
    if (!slot) return;

    createBooking(
      {
        amenityId: id,
        startTime: slot.startTime,
        endTime: slot.endTime,
        attendeesCount: 1,
      },
      {
        onSuccess: () => {
          router.replace(
            Routes.Amenities.Confirm(
              id,
              amenity?.name || "Amenity",
              formatDate(slot.startTime, "short"),
              slot.label,
            ),
          );
        },
        onError: (err) => {
          Alert.alert("Booking Failed", err.message || "Failed to make reservation.");
        },
      },
    );
  };

  if (loadingAmenity || loadingBookings) {
    return <Loading />;
  }

  const fee = amenity?.bookingFee ? `₹${amenity.bookingFee}` : "Free";

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScreenHeader title={`Book ${amenity?.name || "Amenity"}`} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Horizontal Calendar */}
        <HorizontalCalendar selectedDate={selectedDate} onDateChange={setSelectedDate} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Time Slot</Text>
          {slots.length === 0 ? (
            <Text style={{ color: theme.colors.textMuted, marginTop: theme.spacing.md, textAlign: "center" }}>
              No slots available or closed today.
            </Text>
          ) : (
            <View style={styles.slotsContainer}>
              {slots.map((slot) => {
                const isSelected = selectedSlot === slot.id;
                return (
                  <TouchableOpacity
                    key={slot.id}
                    disabled={slot.isBooked}
                    onPress={() => setSelectedSlot(slot.id)}
                    style={[
                      styles.slotButton,
                      slot.isBooked && styles.bookedSlot,
                      isSelected && styles.selectedSlot,
                    ]}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.slotText,
                        slot.isBooked && styles.bookedSlotText,
                        isSelected && styles.selectedSlotText,
                      ]}
                    >
                      {slot.label}
                    </Text>
                    {isSelected && <View style={styles.selectedDot} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>

        {/* Pricing & CTA */}
        {slots.length > 0 && (
          <View style={styles.priceContainer}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Total Amount</Text>
              <Text style={styles.priceValue}>{fee}</Text>
            </View>
            <Button
              onPress={handleContinue}
              disabled={!selectedSlot || isBooking}
              style={styles.continueButton}
            >
              {isBooking ? "Booking..." : "Continue"}
            </Button>
          </View>
        )}
      </ScrollView>

      <Modal
        visible={confirmVisible}
        onClose={() => setConfirmVisible(false)}
        title="Confirm Booking"
        description={`Are you sure you want to book ${amenity?.name || "this amenity"} for ${fee}?`}
        confirmLabel="Confirm Booking"
        cancelLabel="Cancel"
        onConfirm={executeBooking}
        confirmVariant="primary"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  section: {
    paddingHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  slotsContainer: {
    gap: theme.spacing.sm,
  },
  slotButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
  },
  bookedSlot: {
    backgroundColor: theme.colors.surfaceSecondary,
    opacity: 0.5,
  },
  selectedSlot: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  slotText: {
    fontSize: 14,
    fontWeight: theme.fontWeights.semibold,
    color: theme.colors.text,
  },
  bookedSlotText: {
    color: theme.colors.textMuted,
    textDecorationLine: "line-through",
  },
  selectedSlotText: {
    color: theme.colors.text,
  },
  selectedDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: theme.colors.primaryDark,
  },
  priceContainer: {
    padding: theme.spacing.lg,
    marginTop: theme.spacing.xl,
    borderTopWidth: 1,
    borderColor: theme.colors.border,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  priceLabel: {
    fontSize: 14,
    fontWeight: theme.fontWeights.semibold,
    color: theme.colors.textSecondary,
  },
  priceValue: {
    fontSize: 18,
    fontWeight: theme.fontWeights.extrabold,
    color: theme.colors.text,
  },
  continueButton: {
    height: 52,
  },
});
