import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format in which the segment will be exported. */
export const DataFormat = {
  Csv: "CSV",
  Jsonl: "JSONL",
  Orc: "ORC",
} as const;
export type DataFormat = (typeof DataFormat)[keyof typeof DataFormat] | (string & {});

export const dataFormatSchema: EnumSchema<DataFormat> = s.enumOf<DataFormat>(DataFormat);
