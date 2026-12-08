import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationSummarySchema, type EvaluationSummary } from "./evaluation-summary.js";

export type ListContactEvaluationsResponse = {
  /** Provides details about a list of contact evaluations belonging to an instance. */
  evaluationSummaryList: EvaluationSummary[];
  /**
   * If there are additional results, this is the token for the next set of results. This is always
   * returned as null in the response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactEvaluationsResponseSchema: Schema<ListContactEvaluationsResponse> =
  s.object<ListContactEvaluationsResponse>(
    {
      evaluationSummaryList: s.array(s.lazy(() => evaluationSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        evaluationSummaryList: "EvaluationSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
