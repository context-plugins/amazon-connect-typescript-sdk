import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of event that triggered the membership change. The following are valid values: LIVE:
 * Real-time event triggered by a profile or calculated attribute change (Classic segments only).
 * SCHEDULE: Event generated during a scheduled execution.
 */
export const EventType = {
  Live: "LIVE",
  Schedule: "SCHEDULE",
} as const;
export type EventType = (typeof EventType)[keyof typeof EventType] | (string & {});

export const eventTypeSchema: EnumSchema<EventType> = s.enumOf<EventType>(EventType);
