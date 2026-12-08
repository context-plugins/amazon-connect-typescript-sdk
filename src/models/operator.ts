import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operator of the threshold. */
export const Operator = {
  EqualTo: "EQUAL_TO",
  GreaterThan: "GREATER_THAN",
  LessThan: "LESS_THAN",
  NotEqualTo: "NOT_EQUAL_TO",
} as const;
export type Operator = (typeof Operator)[keyof typeof Operator] | (string & {});

export const operatorSchema: EnumSchema<Operator> = s.enumOf<Operator>(Operator);
