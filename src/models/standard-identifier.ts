import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StandardIdentifier = {
  Profile: "PROFILE",
  Asset: "ASSET",
  Case: "CASE",
  Device: "DEVICE",
  WebAnalytics: "WEB_ANALYTICS",
  Order: "ORDER",
  CommunicationRecord: "COMMUNICATION_RECORD",
  AirPreference: "AIR_PREFERENCE",
  HotelPreference: "HOTEL_PREFERENCE",
  AirBooking: "AIR_BOOKING",
  AirSegment: "AIR_SEGMENT",
  HotelReservation: "HOTEL_RESERVATION",
  HotelStayRevenue: "HOTEL_STAY_REVENUE",
  Loyalty: "LOYALTY",
  LoyaltyTransaction: "LOYALTY_TRANSACTION",
  LoyaltyPromotion: "LOYALTY_PROMOTION",
  Unique: "UNIQUE",
  Secondary: "SECONDARY",
  LookupOnly: "LOOKUP_ONLY",
  NewOnly: "NEW_ONLY",
} as const;
export type StandardIdentifier = (typeof StandardIdentifier)[keyof typeof StandardIdentifier] | (string & {});

export const standardIdentifierSchema: EnumSchema<StandardIdentifier> =
  s.enumOf<StandardIdentifier>(StandardIdentifier);
