import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisconnectDetails = {
  /**
   * Indicates the potential disconnection issues for a call. This field is not populated if the
   * service does not detect potential issues.
   */
  potentialDisconnectIssue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disconnectDetailsSchema: Schema<DisconnectDetails> = s.object<DisconnectDetails>(
  {
    potentialDisconnectIssue: s.optional(s.string()),
    _keysMap: {
      potentialDisconnectIssue: "PotentialDisconnectIssue",
    },
  },
  { additionalProperties: s.json() },
);
