import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormVersionSummarySchema,
  type EvaluationFormVersionSummary,
} from "./evaluation-form-version-summary.js";

export type ListEvaluationFormVersionsResponse = {
  /** Provides details about a list of evaluation forms belonging to an instance. */
  evaluationFormVersionSummaryList: EvaluationFormVersionSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEvaluationFormVersionsResponseSchema: Schema<ListEvaluationFormVersionsResponse> =
  s.object<ListEvaluationFormVersionsResponse>(
    {
      evaluationFormVersionSummaryList: s.array(s.lazy(() => evaluationFormVersionSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        evaluationFormVersionSummaryList: "EvaluationFormVersionSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
