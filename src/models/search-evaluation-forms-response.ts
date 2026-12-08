import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormSearchSummarySchema,
  type EvaluationFormSearchSummary,
} from "./evaluation-form-search-summary.js";

export type SearchEvaluationFormsResponse = {
  /** Information about the returned evaluation forms. */
  evaluationFormSearchSummaryList?: EvaluationFormSearchSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of evaluation forms that matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchEvaluationFormsResponseSchema: Schema<SearchEvaluationFormsResponse> =
  s.object<SearchEvaluationFormsResponse>(
    {
      evaluationFormSearchSummaryList: s.optional(s.array(s.lazy(() => evaluationFormSearchSummarySchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        evaluationFormSearchSummaryList: "EvaluationFormSearchSummaryList",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
