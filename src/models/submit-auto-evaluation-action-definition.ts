import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubmitAutoEvaluationActionDefinition = {
  /** The identifier of the auto-evaluation enabled form. */
  evaluationFormId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const submitAutoEvaluationActionDefinitionSchema: Schema<SubmitAutoEvaluationActionDefinition> =
  s.object<SubmitAutoEvaluationActionDefinition>(
    {
      evaluationFormId: s.string(),
      _keysMap: {
        evaluationFormId: "EvaluationFormId",
      },
    },
    { additionalProperties: s.json() },
  );
