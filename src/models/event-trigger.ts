import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventTrigger = {
  customerProfilesDomainArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTriggerSchema: Schema<EventTrigger> = s.object<EventTrigger>(
  {
    customerProfilesDomainArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
