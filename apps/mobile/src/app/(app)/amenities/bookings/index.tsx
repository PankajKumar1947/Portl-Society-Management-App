import React, { useState } from "react";
import { View, FlatList, StyleSheet, Image, Text, TextInput, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { theme, Routes } from "@/constants";
import { ScreenHeader } from "@/components/ui/screen-header";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGetMyAmenityBookings } from "@repo/operations";
import { formatDate } from "@/utils/date";
import Loading from "@/components/ui/loading";
import { EmptyState } from "@/components/layout/empty-state";
import { AmenityBookingData } from "@repo/schema";

const FILTER_TABS_BOOKINGS = [
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past" },
  { id: "cancelled", label: "Cancelled" },
];

export default function MyBookingsScreen() {
  const router = useRouter();
  const [activeBookingFilter, setActiveBookingFilter] = useState("upcoming");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: bookings = [], isLoading, refetch } = useGetMyAmenityBookings({
    filter: activeBookingFilter as "upcoming" | "past" | "cancelled",
    search: searchQuery || undefined,
  });

  if (isLoading) {
    return <Loading />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScreenHeader title="My Bookings" showBack={true} />

      <View style={styles.searchContainer}>
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={20} color={theme.colors.textMuted} style={styles.searchIcon} />
            <TextInput
              placeholder="Search bookings..."
              placeholderTextColor={theme.colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={styles.searchInput}
            />
            {searchQuery ? (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <Ionicons name="close-circle" size={18} color={theme.colors.textMuted} />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </View>

      <FilterTabs
        tabs={FILTER_TABS_BOOKINGS}
        activeTab={activeBookingFilter}
        onTabChange={setActiveBookingFilter}
        style={styles.filterTabs}
      />

      <FlatList
        data={bookings}
        keyExtractor={(item) => item.bookingId}
        contentContainerStyle={styles.list}
        refreshing={isLoading}
        onRefresh={refetch}
        ListEmptyComponent={
          <EmptyState
            title={`No ${activeBookingFilter} bookings`}
            description={`You have no ${activeBookingFilter} amenity bookings matching your search.`}
            icon="calendar-outline"
          />
        }
        renderItem={({ item }: { item: AmenityBookingData }) => {
          const amenityName = item.amenity?.name || "Amenity";
          const imageUrl = item.amenity?.thumbnailFile?.url || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop";
          const dateStr = formatDate(item.startTime, "short");
          const timeSlotStr = `${formatDate(item.startTime, "time")} – ${formatDate(item.endTime, "time")}`;

          return (
            <Card
              variant="flat"
              style={styles.bookingCard}
              onPress={() =>
                router.push(
                  Routes.Amenities.Bookings.Details(
                    item.amenityId,
                    amenityName,
                    dateStr,
                    timeSlotStr,
                    item.status.toLowerCase(),
                    item.bookingId
                  )
                )
              }
            >
              <Image source={{ uri: imageUrl }} style={styles.bookingImage} />
              <View style={styles.bookingInfo}>
                <Text style={styles.bookingName}>{amenityName}</Text>
                <Text style={styles.bookingDetails}>{dateStr}</Text>
                <Text style={styles.bookingDetails}>{timeSlotStr}</Text>
              </View>
              <Badge variant={item.status === "CONFIRMED" ? "success" : item.status === "PENDING" ? "primary" : "secondary"}>
                {item.status.toLowerCase()}
              </Badge>
            </Card>
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  searchContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
  },
  searchRow: {
    flexDirection: "row",
    gap: theme.spacing.sm,
    alignItems: "center",
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderColor: theme.colors.border,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.md,
    height: 44,
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: theme.colors.text,
    fontSize: 14,
    height: "100%",
  },
  filterTabs: {
    marginBottom: theme.spacing.sm,
  },
  list: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: 40,
  },
  bookingCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
  },
  bookingImage: {
    width: 60,
    height: 60,
    borderRadius: theme.radius.md,
  },
  bookingInfo: {
    flex: 1,
    marginLeft: theme.spacing.md,
    gap: 2,
  },
  bookingName: {
    fontSize: 15,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
  },
  bookingDetails: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  separator: {
    height: theme.spacing.md,
  },
});
