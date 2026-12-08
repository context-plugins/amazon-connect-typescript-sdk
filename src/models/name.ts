import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the metric to retrieve. Supported values are POSITION_IN_QUEUE (returns the contact's
 * current position in the queue) and ESTIMATED_WAIT_TIME (returns the predicted wait time in
 * seconds).
 */
export const Name = {
  EstimatedWaitTime: "ESTIMATED_WAIT_TIME",
  PositionInQueue: "POSITION_IN_QUEUE",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
