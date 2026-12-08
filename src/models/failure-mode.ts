import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The desired behavior for failed message processing. */
export const FailureMode = {
  DeliverUnprocessedMessage: "DELIVER_UNPROCESSED_MESSAGE",
  DoNotDeliverUnprocessedMessage: "DO_NOT_DELIVER_UNPROCESSED_MESSAGE",
} as const;
export type FailureMode = (typeof FailureMode)[keyof typeof FailureMode] | (string & {});

export const failureModeSchema: EnumSchema<FailureMode> = s.enumOf<FailureMode>(FailureMode);
