import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type SmsOutboundMode = {
  agentless?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smsOutboundModeSchema: Schema<SmsOutboundMode> = s.object<SmsOutboundMode>(
  {
    agentless: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
