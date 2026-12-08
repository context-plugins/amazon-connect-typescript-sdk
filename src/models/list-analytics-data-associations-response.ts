import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analyticsDataAssociationResultSchema,
  type AnalyticsDataAssociationResult,
} from "./analytics-data-association-result.js";

export type ListAnalyticsDataAssociationsResponse = {
  /**
   * An array of successful results: DataSetId, TargetAccountId, ResourceShareId, ResourceShareArn.
   * This is a paginated API, so nextToken is given if there are more results to be returned.
   */
  results?: AnalyticsDataAssociationResult[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnalyticsDataAssociationsResponseSchema: Schema<ListAnalyticsDataAssociationsResponse> =
  s.object<ListAnalyticsDataAssociationsResponse>(
    {
      results: s.optional(s.array(s.lazy(() => analyticsDataAssociationResultSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        results: "Results",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
