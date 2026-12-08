import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rangeOverrideSchema, type RangeOverride } from "./range-override.js";

export type ConditionOverrides = {
  range?: RangeOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionOverridesSchema: Schema<ConditionOverrides> = s.object<ConditionOverrides>(
  {
    range: s.optional(s.lazy(() => rangeOverrideSchema)),
    _keysMap: {
      range: "Range",
    },
  },
  { additionalProperties: s.json() },
);
