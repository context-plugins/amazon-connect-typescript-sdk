import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidationEnum = {
  /**
   * Boolean that defaults to false. When true, only values specified in the enum list are allowed.
   * When false, custom values beyond the enumerated list are permitted.
   */
  strict?: boolean;
  /**
   * A list of predefined values that are allowed for this attribute. These values are always
   * permitted regardless of the Strict setting.
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationEnumSchema: Schema<ValidationEnum> = s.object<ValidationEnum>(
  {
    strict: s.optional(s.boolean()),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      strict: "Strict",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
