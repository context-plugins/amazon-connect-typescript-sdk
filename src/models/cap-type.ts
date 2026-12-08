import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of diversity cap to apply. Valid values are PERCENTAGE (interpret Target as a percentage
 * of returned items) and VALUE (interpret Target as an absolute count).
 */
export const CapType = {
  Percentage: "PERCENTAGE",
  Value: "VALUE",
} as const;
export type CapType = (typeof CapType)[keyof typeof CapType] | (string & {});

export const capTypeSchema: EnumSchema<CapType> = s.enumOf<CapType>(CapType);
