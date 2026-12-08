import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A comparator to be used against list of values. */
export const Comparator = {
  In: "IN",
  NotIn: "NOT_IN",
  AllIn: "ALL_IN",
  Exact: "EXACT",
} as const;
export type Comparator = (typeof Comparator)[keyof typeof Comparator] | (string & {});

export const comparatorSchema: EnumSchema<Comparator> = s.enumOf<Comparator>(Comparator);
