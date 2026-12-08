import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the sort attribute (e.g., string, number, date). */
export const DataType = {
  String: "STRING",
  Number: "NUMBER",
  Date: "DATE",
} as const;
export type DataType = (typeof DataType)[keyof typeof DataType] | (string & {});

export const dataTypeSchema: EnumSchema<DataType> = s.enumOf<DataType>(DataType);
