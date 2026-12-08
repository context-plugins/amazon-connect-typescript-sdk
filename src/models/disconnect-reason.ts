import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisconnectReason = {
  /** A code that indicates how the contact was terminated. */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disconnectReasonSchema: Schema<DisconnectReason> = s.object<DisconnectReason>(
  {
    code: s.optional(s.string()),
    _keysMap: {
      code: "Code",
    },
  },
  { additionalProperties: s.json() },
);
