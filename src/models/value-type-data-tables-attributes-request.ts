import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of value allowed or the resultant type after the value's expression is evaluated. Must
 * be one of TEXT, TEXT_LIST, NUMBER, NUMBER_LIST, and BOOLEAN.
 */
export const ValueTypeDataTablesAttributesRequest = {
  Text: "TEXT",
  Number: "NUMBER",
  Boolean: "BOOLEAN",
  TextList: "TEXT_LIST",
  NumberList: "NUMBER_LIST",
} as const;
export type ValueTypeDataTablesAttributesRequest =
  | (typeof ValueTypeDataTablesAttributesRequest)[keyof typeof ValueTypeDataTablesAttributesRequest]
  | (string & {});

export const valueTypeDataTablesAttributesRequestSchema: EnumSchema<ValueTypeDataTablesAttributesRequest> =
  s.enumOf<ValueTypeDataTablesAttributesRequest>(ValueTypeDataTablesAttributesRequest);
