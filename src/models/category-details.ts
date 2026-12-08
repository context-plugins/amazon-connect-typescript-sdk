import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pointOfInterestSchema, type PointOfInterest } from "./point-of-interest.js";

export type CategoryDetails = {
  /** The section of audio where the category rule was detected. */
  pointsOfInterest: PointOfInterest[];
  /** The unique identifier of the rule that created the matched category. */
  ruleId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categoryDetailsSchema: Schema<CategoryDetails> = s.object<CategoryDetails>(
  {
    pointsOfInterest: s.array(s.lazy(() => pointOfInterestSchema)),
    ruleId: s.optional(s.string()),
    _keysMap: {
      pointsOfInterest: "PointsOfInterest",
      ruleId: "RuleId",
    },
  },
  { additionalProperties: s.json() },
);
