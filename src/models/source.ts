import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTriggerSchema, type EventTrigger } from "./event-trigger.js";

/** Exactly one member is set. */
export type Source = {
  customerProfilesSegmentArn?: string;
  eventTrigger?: EventTrigger;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceSchema: Schema<Source> = s.object<Source>(
  {
    customerProfilesSegmentArn: s.optional(s.string()),
    eventTrigger: s.optional(s.lazy(() => eventTriggerSchema)),
  },
  { additionalProperties: s.json() },
);
