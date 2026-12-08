import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the field on which to sort. */
export const FieldName = {
  InitiationTimestamp: "INITIATION_TIMESTAMP",
  ScheduledTimestamp: "SCHEDULED_TIMESTAMP",
  ConnectedToAgentTimestamp: "CONNECTED_TO_AGENT_TIMESTAMP",
  DisconnectTimestamp: "DISCONNECT_TIMESTAMP",
  InitiationMethod: "INITIATION_METHOD",
  Channel: "CHANNEL",
  ExpiryTimestamp: "EXPIRY_TIMESTAMP",
} as const;
export type FieldName = (typeof FieldName)[keyof typeof FieldName] | (string & {});

export const fieldNameSchema: EnumSchema<FieldName> = s.enumOf<FieldName>(FieldName);
