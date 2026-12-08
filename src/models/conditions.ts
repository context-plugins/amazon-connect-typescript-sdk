import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileRangeSchema, type ProfileRange } from "./profile-range.js";
import { profileThresholdSchema, type ProfileThreshold } from "./profile-threshold.js";

export type Conditions = {
  range?: ProfileRange;
  /** The number of profile objects used for the calculated attribute. */
  objectCount?: number;
  threshold?: ProfileThreshold;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionsSchema: Schema<Conditions> = s.object<Conditions>(
  {
    range: s.optional(s.lazy(() => profileRangeSchema)),
    objectCount: s.optional(s.int()),
    threshold: s.optional(s.lazy(() => profileThresholdSchema)),
    _keysMap: {
      range: "Range",
      objectCount: "ObjectCount",
      threshold: "Threshold",
    },
  },
  { additionalProperties: s.json() },
);
