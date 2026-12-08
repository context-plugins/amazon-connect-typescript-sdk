import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Define whether to include or exclude objects for Calculated Attributed calculation that fit the
 * filter groups criteria.
 */
export const Include = {
  All: "ALL",
  Any: "ANY",
  None: "NONE",
} as const;
export type Include = (typeof Include)[keyof typeof Include] | (string & {});

export const includeSchema: EnumSchema<Include> = s.enumOf<Include>(Include);
