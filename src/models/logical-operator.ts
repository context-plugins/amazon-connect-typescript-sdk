import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operator used to combine multiple dimensions. */
export const LogicalOperator = {
  Any: "ANY",
  All: "ALL",
  None: "NONE",
} as const;
export type LogicalOperator = (typeof LogicalOperator)[keyof typeof LogicalOperator] | (string & {});

export const logicalOperatorSchema: EnumSchema<LogicalOperator> = s.enumOf<LogicalOperator>(LogicalOperator);
