import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Subscription = {
  /** The name of the subscription. */
  event: string;
  /** The description of the subscription. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionSchema: Schema<Subscription> = s.object<Subscription>(
  {
    event: s.string(),
    description: s.optional(s.string()),
    _keysMap: {
      event: "Event",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
