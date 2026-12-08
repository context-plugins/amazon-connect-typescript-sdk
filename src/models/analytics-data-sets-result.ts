import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalyticsDataSetsResult = {
  /** The identifier of the dataset. */
  dataSetId?: string;
  /** The name of the dataset. */
  dataSetName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsDataSetsResultSchema: Schema<AnalyticsDataSetsResult> =
  s.object<AnalyticsDataSetsResult>(
    {
      dataSetId: s.optional(s.string()),
      dataSetName: s.optional(s.string()),
      _keysMap: {
        dataSetId: "DataSetId",
        dataSetName: "DataSetName",
      },
    },
    { additionalProperties: s.json() },
  );
