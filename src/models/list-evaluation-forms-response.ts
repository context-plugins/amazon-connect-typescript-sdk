import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationFormSummarySchema, type EvaluationFormSummary } from "./evaluation-form-summary.js";

export type ListEvaluationFormsResponse = {
  /** Provides details about a list of evaluation forms belonging to an instance. */
  evaluationFormSummaryList: EvaluationFormSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEvaluationFormsResponseSchema: Schema<ListEvaluationFormsResponse> =
  s.object<ListEvaluationFormsResponse>(
    {
      evaluationFormSummaryList: s.array(s.lazy(() => evaluationFormSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        evaluationFormSummaryList: "EvaluationFormSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
