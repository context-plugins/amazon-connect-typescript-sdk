import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operandOneSchema, type OperandOne } from "./operand-one.js";
import { operandTwoSchema, type OperandTwo } from "./operand-two.js";

export type BooleanOperands = {
  /** Exactly one member is set. */
  operandOne: OperandOne;
  /** Exactly one member is set. */
  operandTwo: OperandTwo;
  /** The value of the outer rule if the condition evaluates to true. */
  result: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const booleanOperandsSchema: Schema<BooleanOperands> = s.object<BooleanOperands>(
  {
    operandOne: operandOneSchema,
    operandTwo: operandTwoSchema,
    result: s.boolean(),
  },
  { additionalProperties: s.json() },
);
