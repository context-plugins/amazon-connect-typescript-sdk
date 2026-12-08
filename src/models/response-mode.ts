import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mode in which responses should be sent to the participant. */
export const ResponseMode = {
  Incremental: "INCREMENTAL",
  Complete: "COMPLETE",
} as const;
export type ResponseMode = (typeof ResponseMode)[keyof typeof ResponseMode] | (string & {});

export const responseModeSchema: EnumSchema<ResponseMode> = s.enumOf<ResponseMode>(ResponseMode);
