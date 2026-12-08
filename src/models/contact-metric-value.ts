import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type ContactMetricValue = {
  /**
   * The numeric value of the metric result. For POSITION_IN_QUEUE, this represents the contact's
   * current position in the queue (e.g., 3.00 means third in line). For ESTIMATED_WAIT_TIME, this
   * represents the predicted wait time in seconds (e.g., 120.00 means approximately 2 minutes).
   */
  number?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactMetricValueSchema: Schema<ContactMetricValue> = s.object<ContactMetricValue>(
  {
    number: s.optional(s.float64()),
    _keysMap: {
      number: "Number",
    },
  },
  { additionalProperties: s.json() },
);
