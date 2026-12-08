import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A condition that filters views by their status. */
export const ViewStatusCondition = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type ViewStatusCondition =
  | (typeof ViewStatusCondition)[keyof typeof ViewStatusCondition]
  | (string & {});

export const viewStatusConditionSchema: EnumSchema<ViewStatusCondition> =
  s.enumOf<ViewStatusCondition>(ViewStatusCondition);
