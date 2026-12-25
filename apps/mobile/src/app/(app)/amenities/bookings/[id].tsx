import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Image, Text, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { theme, Routes } from "@/constants";
import { ScreenHeader } from "@/components/ui/screen-header";
import { Card } from "@/components/ui/card";
import { InfoRow } from "@/components/ui/info-row";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Divider } from "@/components/ui/divider";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAccessControl, useGetAmenityBookingDetail, useUpdateAmenityBookingStatus } from "@repo/operations";
import { AclResource } from "@repo/schema";
import { formatDate } from "@/utils/date";
import Loading from "@/components/ui/loading";

export default function BookingDetailsScreen() {
  const router = useRouter();
  const { id, bookingId } = useLocalSearchParams<{
    id: string;
    bookingId: string;
  }>();

  const [cancelModalVisible, setCancelModalVisible] = useState(false);

  const { data: booking, isLoading } = useGetAmenityBookingDetail(bookingId || "");
  const { mutate: cancelBooking, isPending: isCancelling } = useUpdateAmenityBookingStatus(bookingId || "");

  const { canDelete } = useAccessControl(AclResource.AMENITIES);

  const handleCancelBooking = () => {
    cancelBooking(
      { status: "CANCELLED" },
      {
        onSuccess: () => {
          setCancelModalVisible(false);
          router.replace(Routes.Amenities.Bookings.Index);
        },
        onError: (err) => {
          setCancelModalVisible(false);
          Alert.alert("Cancellation Failed", err.message || "Failed to cancel booking.");
        },
      },
    );
  };

  if (isLoading || !booking) {
    return <Loading />;
  }

  const isUpcoming = booking.status === "CONFIRMED" || booking.status === "PENDING";
  const dateStr = formatDate(booking.startTime, "short");
  const timeSlotStr = `${formatDate(booking.startTime, "time")} – ${formatDate(booking.endTime, "time")}`;
  const priceStr = booking.amenity?.bookingFee ? `₹${booking.amenity.bookingFee}` : "Free";
  const imageUrl = booking.amenity?.thumbnailFile?.url || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop";

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScreenHeader title="Booking Details" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: imageUrl }} style={styles.headerImage} />

        <View style={styles.content}>
          <Text style={styles.title}>{booking.amenity?.name || "Amenity"}</Text>
          <Text style={[styles.statusText, { color: booking.status === "CANCELLED" ? theme.colors.danger : theme.colors.primaryDark }]}>
            Status: {booking.status.toLowerCase()}
          </Text>

          <Card variant="flat" style={styles.detailsCard}>
            <InfoRow icon="calendar-outline" label="Date" value={dateStr} />
            <Divider spacing={theme.spacing.sm} />
            <InfoRow icon="time-outline" label="Time Slot" value={timeSlotStr} />
            <Divider spacing={theme.spacing.sm} />
            <InfoRow icon="wallet-outline" label="Amount Paid" value={priceStr} />
            <Divider spacing={theme.spacing.sm} />
            <InfoRow icon="barcode-outline" label="Booking ID" value={booking.bookingId} />
          </Card>

          {isUpcoming && canDelete && (
            <Button
              variant="outline"
              onPress={() => setCancelModalVisible(true)}
              style={styles.cancelButton}
              textStyle={{ color: theme.colors.danger }}
              disabled={isCancelling}
            >
              {isCancelling ? "Cancelling..." : "Cancel Booking"}
            </Button>
          )}
        </View>
      </ScrollView>

      <Modal
        visible={cancelModalVisible}
        onClose={() => setCancelModalVisible(false)}
        title="Cancel Booking"
        description="Are you sure you want to cancel this booking? This action cannot be undone."
        confirmLabel="Yes, Cancel"
        cancelLabel="No, Keep"
        onConfirm={handleCancelBooking}
        confirmVariant="danger"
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
    paddingBottom: 112,
  },
  headerImage: {
    width: "100%",
    height: 200,
  },
  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  title: {
    fontSize: 22,
    fontWeight: theme.fontWeights.extrabold,
    color: theme.colors.text,
  },
  statusText: {
    fontSize: 14,
    fontWeight: theme.fontWeights.semibold,
    color: theme.colors.primaryDark,
    marginBottom: theme.spacing.xs,
    textTransform: "capitalize",
  },
  detailsCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
  },
  cancelButton: {
    height: 52,
    borderColor: theme.colors.danger,
    marginTop: theme.spacing.lg,
  },
});
