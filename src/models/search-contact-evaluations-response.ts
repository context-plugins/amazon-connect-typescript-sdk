import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationSearchSummarySchema, type EvaluationSearchSummary } from "./evaluation-search-summary.js";

export type SearchContactEvaluationsResponse = {
  /** Contains information about contact evaluations. */
  evaluationSearchSummaryList?: EvaluationSearchSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of contact evaluations that matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchContactEvaluationsResponseSchema: Schema<SearchContactEvaluationsResponse> =
  s.object<SearchContactEvaluationsResponse>(
    {
      evaluationSearchSummaryList: s.optional(s.array(s.lazy(() => evaluationSearchSummarySchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        evaluationSearchSummaryList: "EvaluationSearchSummaryList",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
