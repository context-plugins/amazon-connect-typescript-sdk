import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormAiVersionLifecycleSchema,
  type EvaluationFormAiVersionLifecycle,
} from "./evaluation-form-ai-version-lifecycle.js";

export type EvaluationFormAiVersionSummary = {
  /** The name of the AI version. */
  aiVersionName: string;
  aiVersionLifecycle: EvaluationFormAiVersionLifecycle;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormAiVersionSummarySchema: Schema<EvaluationFormAiVersionSummary> =
  s.object<EvaluationFormAiVersionSummary>(
    {
      aiVersionName: s.string(),
      aiVersionLifecycle: evaluationFormAiVersionLifecycleSchema,
      _keysMap: {
        aiVersionName: "AIVersionName",
        aiVersionLifecycle: "AIVersionLifecycle",
      },
    },
    { additionalProperties: s.json() },
  );
