import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldValueUnion = {
  /** A Boolean number value type. */
  booleanValue?: boolean;
  /** A Double number value type. */
  doubleValue?: number;
  emptyValue?: Record<string, unknown>;
  /** String value type. */
  stringValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValueUnionSchema: Schema<FieldValueUnion> = s.object<FieldValueUnion>(
  {
    booleanValue: s.optional(s.boolean()),
    doubleValue: s.optional(s.float64()),
    emptyValue: s.optional(s.record(s.string(), s.unknown())),
    stringValue: s.optional(s.string()),
    _keysMap: {
      booleanValue: "BooleanValue",
      doubleValue: "DoubleValue",
      emptyValue: "EmptyValue",
      stringValue: "StringValue",
    },
  },
  { additionalProperties: s.json() },
);
