import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type OperandOne = {
  /** The field ID that this operand should take the value of. */
  fieldId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operandOneSchema: Schema<OperandOne> = s.object<OperandOne>(
  {
    fieldId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
