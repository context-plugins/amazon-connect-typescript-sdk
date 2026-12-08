import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operation to be performed on the provided Marketo source fields. */
export const Marketo = {
  Projection: "PROJECTION",
  LessThan: "LESS_THAN",
  GreaterThan: "GREATER_THAN",
  Between: "BETWEEN",
  Addition: "ADDITION",
  Multiplication: "MULTIPLICATION",
  Division: "DIVISION",
  Subtraction: "SUBTRACTION",
  MaskAll: "MASK_ALL",
  MaskFirstN: "MASK_FIRST_N",
  MaskLastN: "MASK_LAST_N",
  ValidateNonNull: "VALIDATE_NON_NULL",
  ValidateNonZero: "VALIDATE_NON_ZERO",
  ValidateNonNegative: "VALIDATE_NON_NEGATIVE",
  ValidateNumeric: "VALIDATE_NUMERIC",
  NoOp: "NO_OP",
} as const;
export type Marketo = (typeof Marketo)[keyof typeof Marketo] | (string & {});

export const marketoSchema: EnumSchema<Marketo> = s.enumOf<Marketo>(Marketo);
