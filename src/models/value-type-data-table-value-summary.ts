import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The summary's value type. */
export const ValueTypeDataTableValueSummary = {
  Text: "TEXT",
  Number: "NUMBER",
  Boolean: "BOOLEAN",
  TextList: "TEXT_LIST",
  NumberList: "NUMBER_LIST",
} as const;
export type ValueTypeDataTableValueSummary =
  | (typeof ValueTypeDataTableValueSummary)[keyof typeof ValueTypeDataTableValueSummary]
  | (string & {});

export const valueTypeDataTableValueSummarySchema: EnumSchema<ValueTypeDataTableValueSummary> =
  s.enumOf<ValueTypeDataTableValueSummary>(ValueTypeDataTableValueSummary);
