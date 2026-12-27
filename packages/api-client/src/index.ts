export * from "./auth/auth.query";
export * from "./auth/auth.route";
export * from "./society/society.query";
export * from "./society/society.route";
export * from "./user/user.query";
export * from "./user/user.route";
export * from "./tower/tower.query";
export * from "./tower/tower.route";
export * from "./flat/flat.query";
export * from "./flat/flat.route";
export * from "./resident/resident.query";
export * from "./resident/resident.route";
export * from "./guard/guard.query";
export * from "./guard/guard.route";
export * from "./notice/notice.query";
export * from "./notice/notice.route";
export * from "./poll/poll.query";
export * from "./poll/poll.route";
export * from "./media/media.query";
export * from "./media/media.route";
export * from "./amenity/amenity.query";
export * from "./amenity/amenity.route";
export * from "./amenity-booking/amenity-booking.query";
export * from "./amenity-booking/amenity-booking.route";
export * from "./complaint/complaint.query";
export * from "./complaint/complaint.route";
export * from "./helpdesk-ticket/helpdesk-ticket.query";
export * from "./helpdesk-ticket/helpdesk-ticket.route";
export * from "./family-member/family-member.query";
export * from "./family-member/family-member.route";
export * from "./acl/acl.query";
export * from "./acl/acl.route";
export * from "./visitor/visitor.query";
export * from "./visitor/visitor.route";
export * from "./notification/notification.query";
export * from "./notification/notification.route";
export * from "./socials/socials.query";
export * from "./socials/socials.route";
export * from "./dashboard/dashboard.query";
export * from "./dashboard/dashboard.route";
export {
  setAccessToken,
  setRefreshToken,
  setOnTokenRefresh,
  setOnAuthError,
  setOnApiError,
  apiClient,
} from "./services/axios-instance";
export type { ApiErrorResponse } from "./services/api-error-handler";
