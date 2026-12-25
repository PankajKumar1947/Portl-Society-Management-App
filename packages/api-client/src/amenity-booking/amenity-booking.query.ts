export const amenityBookingQueries = {
  create: {
    key: ["create-amenity-booking"],
    endpoint: "/amenity-bookings",
  },
  myList: {
    key: ["my-amenity-bookings"],
    endpoint: "/amenity-bookings/my",
  },
  societyList: {
    key: ["society-amenity-bookings"],
    endpoint: "/amenity-bookings/society",
  },
  detail: (id: string) => ({
    key: ["detail-amenity-booking", id],
    endpoint: `/amenity-bookings/${id}`,
  }),
  updateStatus: (id: string) => ({
    key: ["update-amenity-booking-status", id],
    endpoint: `/amenity-bookings/${id}/status`,
  }),
  byAmenity: (amenityId: string) => ({
    key: ["amenity-bookings-by-amenity", amenityId],
    endpoint: `/amenity-bookings/amenity/${amenityId}`,
  }),
};
