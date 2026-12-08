import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of value allowed for this attribute. Must be one of TEXT, TEXT_LIST, NUMBER,
 * NUMBER_LIST, or BOOLEAN. Determines how values are validated and processed.
 */
export const ValueType = {
  Text: "TEXT",
  Number: "NUMBER",
  Boolean: "BOOLEAN",
  TextList: "TEXT_LIST",
  NumberList: "NUMBER_LIST",
} as const;
export type ValueType = (typeof ValueType)[keyof typeof ValueType] | (string & {});

export const valueTypeSchema: EnumSchema<ValueType> = s.enumOf<ValueType>(ValueType);
