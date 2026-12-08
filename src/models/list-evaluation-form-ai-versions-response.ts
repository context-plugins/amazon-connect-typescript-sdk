import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormAiVersionSummarySchema,
  type EvaluationFormAiVersionSummary,
} from "./evaluation-form-ai-version-summary.js";

export type ListEvaluationFormAiVersionsResponse = {
  /** The list of AI version summaries. */
  aiVersionSummaries: EvaluationFormAiVersionSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEvaluationFormAiVersionsResponseSchema: Schema<ListEvaluationFormAiVersionsResponse> =
  s.object<ListEvaluationFormAiVersionsResponse>(
    {
      aiVersionSummaries: s.array(s.lazy(() => evaluationFormAiVersionSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        aiVersionSummaries: "AIVersionSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
