import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the override will be defined as a standard or as a recurring event. For more information
 * about how override types are applied, see Build your list of overrides in the Administrator
 * Guide.
 */
export const OverrideTypeVariantNpoxky = {
  Standard: "STANDARD",
  Open: "OPEN",
  Closed: "CLOSED",
} as const;
export type OverrideTypeVariantNpoxky =
  | (typeof OverrideTypeVariantNpoxky)[keyof typeof OverrideTypeVariantNpoxky]
  | (string & {});

export const overrideTypeVariantNpoxkySchema: EnumSchema<OverrideTypeVariantNpoxky> =
  s.enumOf<OverrideTypeVariantNpoxky>(OverrideTypeVariantNpoxky);
