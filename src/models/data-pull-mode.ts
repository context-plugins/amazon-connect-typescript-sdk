import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether a scheduled flow has an incremental data transfer or a complete data transfer
 * for each flow run.
 */
export const DataPullMode = {
  Incremental: "Incremental",
  Complete: "Complete",
} as const;
export type DataPullMode = (typeof DataPullMode)[keyof typeof DataPullMode] | (string & {});

export const dataPullModeSchema: EnumSchema<DataPullMode> = s.enumOf<DataPullMode>(DataPullMode);
