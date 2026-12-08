import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const QueueTypeListQueues = {
  Standard: "STANDARD",
  Agent: "AGENT",
} as const;
export type QueueTypeListQueues =
  | (typeof QueueTypeListQueues)[keyof typeof QueueTypeListQueues]
  | (string & {});

export const queueTypeListQueuesSchema: EnumSchema<QueueTypeListQueues> =
  s.enumOf<QueueTypeListQueues>(QueueTypeListQueues);
