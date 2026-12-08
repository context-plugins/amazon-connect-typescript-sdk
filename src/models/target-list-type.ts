import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of target list that will be used to filter the users. */
export const TargetListType = {
  Proficiencies: "PROFICIENCIES",
} as const;
export type TargetListType = (typeof TargetListType)[keyof typeof TargetListType] | (string & {});

export const targetListTypeSchema: EnumSchema<TargetListType> = s.enumOf<TargetListType>(TargetListType);
