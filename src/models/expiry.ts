import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Expiry = {
  /** The number of seconds to wait before expiring the routing step. */
  durationInSeconds?: number;
  /** The timestamp indicating when the routing step expires. */
  expiryTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expirySchema: Schema<Expiry> = s.object<Expiry>(
  {
    durationInSeconds: s.optional(s.int()),
    expiryTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      durationInSeconds: "DurationInSeconds",
      expiryTimestamp: "ExpiryTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
