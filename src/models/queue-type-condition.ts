import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of queue. */
export const QueueTypeCondition = {
  Standard: "STANDARD",
} as const;
export type QueueTypeCondition = (typeof QueueTypeCondition)[keyof typeof QueueTypeCondition] | (string & {});

export const queueTypeConditionSchema: EnumSchema<QueueTypeCondition> =
  s.enumOf<QueueTypeCondition>(QueueTypeCondition);
