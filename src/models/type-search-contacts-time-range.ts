import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of timestamp to search. */
export const TypeSearchContactsTimeRange = {
  InitiationTimestamp: "INITIATION_TIMESTAMP",
  ScheduledTimestamp: "SCHEDULED_TIMESTAMP",
  ConnectedToAgentTimestamp: "CONNECTED_TO_AGENT_TIMESTAMP",
  DisconnectTimestamp: "DISCONNECT_TIMESTAMP",
  EnqueueTimestamp: "ENQUEUE_TIMESTAMP",
} as const;
export type TypeSearchContactsTimeRange =
  | (typeof TypeSearchContactsTimeRange)[keyof typeof TypeSearchContactsTimeRange]
  | (string & {});

export const typeSearchContactsTimeRangeSchema: EnumSchema<TypeSearchContactsTimeRange> =
  s.enumOf<TypeSearchContactsTimeRange>(TypeSearchContactsTimeRange);
