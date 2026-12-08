import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the data table. One of PUBLISHED or SAVED. */
export const StatusDataTable = {
  Published: "PUBLISHED",
} as const;
export type StatusDataTable = (typeof StatusDataTable)[keyof typeof StatusDataTable] | (string & {});

export const statusDataTableSchema: EnumSchema<StatusDataTable> = s.enumOf<StatusDataTable>(StatusDataTable);
