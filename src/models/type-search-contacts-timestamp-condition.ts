import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of the timestamps to use for the filter. */
export const TypeSearchContactsTimestampCondition = {
  InitiationTimestamp: "INITIATION_TIMESTAMP",
  ScheduledTimestamp: "SCHEDULED_TIMESTAMP",
  ConnectedToAgentTimestamp: "CONNECTED_TO_AGENT_TIMESTAMP",
  DisconnectTimestamp: "DISCONNECT_TIMESTAMP",
  EnqueueTimestamp: "ENQUEUE_TIMESTAMP",
} as const;
export type TypeSearchContactsTimestampCondition =
  | (typeof TypeSearchContactsTimestampCondition)[keyof typeof TypeSearchContactsTimestampCondition]
  | (string & {});

export const typeSearchContactsTimestampConditionSchema: EnumSchema<TypeSearchContactsTimestampCondition> =
  s.enumOf<TypeSearchContactsTimestampCondition>(TypeSearchContactsTimestampCondition);
