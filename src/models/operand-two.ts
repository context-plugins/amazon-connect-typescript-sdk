import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type OperandTwo = {
  /** String value type. */
  stringValue?: string;
  /** Boolean value type. */
  booleanValue?: boolean;
  /** Double value type. */
  doubleValue?: number;
  emptyValue?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operandTwoSchema: Schema<OperandTwo> = s.object<OperandTwo>(
  {
    stringValue: s.optional(s.string()),
    booleanValue: s.optional(s.boolean()),
    doubleValue: s.optional(s.float64()),
    emptyValue: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
