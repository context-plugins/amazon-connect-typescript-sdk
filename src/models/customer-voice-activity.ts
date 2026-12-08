import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomerVoiceActivity = {
  /** Timestamp that measures the beginning of the customer greeting from an outbound voice call. */
  greetingStartTimestamp?: Date;
  /** Timestamp that measures the end of the customer greeting from an outbound voice call. */
  greetingEndTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerVoiceActivitySchema: Schema<CustomerVoiceActivity> = s.object<CustomerVoiceActivity>(
  {
    greetingStartTimestamp: s.optional(s.dateTime()),
    greetingEndTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      greetingStartTimestamp: "GreetingStartTimestamp",
      greetingEndTimestamp: "GreetingEndTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
