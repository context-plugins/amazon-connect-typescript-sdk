import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrimaryValue = {
  /** The name of the primary attribute that this value belongs to. */
  attributeName: string;
  /**
   * The actual value for the primary attribute. Must be provided as a string regardless of the
   * attribute's value type. Primary values cannot be expressions and must be explicitly specified.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const primaryValueSchema: Schema<PrimaryValue> = s.object<PrimaryValue>(
  {
    attributeName: s.string(),
    value: s.string(),
    _keysMap: {
      attributeName: "AttributeName",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
