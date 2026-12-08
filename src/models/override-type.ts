import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the override will be defined as a standard or as a recurring event. */
export const OverrideType = {
  Standard: "STANDARD",
  Open: "OPEN",
  Closed: "CLOSED",
} as const;
export type OverrideType = (typeof OverrideType)[keyof typeof OverrideType] | (string & {});

export const overrideTypeSchema: EnumSchema<OverrideType> = s.enumOf<OverrideType>(OverrideType);
