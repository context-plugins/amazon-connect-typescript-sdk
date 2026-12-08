import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTypeSchema, type EventType } from "./event-type.js";
import { eventSchema, type Event } from "./event.js";

export type SubscriptionEventItem = {
  /** The unique identifier of a customer profile. */
  profileId?: string;
  /** The timestamp of when the membership change was detected. */
  updatedAt?: Date;
  /**
   * The type of event that triggered the membership change. The following are valid values: LIVE:
   * Real-time event triggered by a profile or calculated attribute change (Classic segments only).
   * SCHEDULE: Event generated during a scheduled execution.
   */
  eventType?: EventType;
  /**
   * Whether the profile joined or left the segment. The following are valid values: JOINED: The
   * profile joined the segment. LEFT: The profile left the segment.
   */
  event?: Event;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionEventItemSchema: Schema<SubscriptionEventItem> = s.object<SubscriptionEventItem>(
  {
    profileId: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    eventType: s.optional(s.lazy(() => eventTypeSchema)),
    event: s.optional(s.lazy(() => eventSchema)),
    _keysMap: {
      profileId: "ProfileId",
      updatedAt: "UpdatedAt",
      eventType: "EventType",
      event: "Event",
    },
  },
  { additionalProperties: s.json() },
);
