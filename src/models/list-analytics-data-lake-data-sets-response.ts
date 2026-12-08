import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyticsDataSetsResultSchema, type AnalyticsDataSetsResult } from "./analytics-data-sets-result.js";

export type ListAnalyticsDataLakeDataSetsResponse = {
  /**
   * An array of successful results: DataSetId, DataSetName. This is a paginated API, so nextToken
   * is given if there are more results to be returned.
   */
  results?: AnalyticsDataSetsResult[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnalyticsDataLakeDataSetsResponseSchema: Schema<ListAnalyticsDataLakeDataSetsResponse> =
  s.object<ListAnalyticsDataLakeDataSetsResponse>(
    {
      results: s.optional(s.array(s.lazy(() => analyticsDataSetsResultSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        results: "Results",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
