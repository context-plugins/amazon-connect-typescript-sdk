import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Range = {
  /** The minimum proficiency level of the range. */
  minProficiencyLevel?: number;
  /** The maximum proficiency level of the range. */
  maxProficiencyLevel?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rangeSchema: Schema<Range> = s.object<Range>(
  {
    minProficiencyLevel: s.optional(s.float64()),
    maxProficiencyLevel: s.optional(s.float64()),
    _keysMap: {
      minProficiencyLevel: "MinProficiencyLevel",
      maxProficiencyLevel: "MaxProficiencyLevel",
    },
  },
  { additionalProperties: s.json() },
);
