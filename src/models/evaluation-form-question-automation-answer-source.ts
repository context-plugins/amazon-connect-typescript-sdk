import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";

export type EvaluationFormQuestionAutomationAnswerSource = {
  /** The automation answer source type. */
  sourceType: SourceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormQuestionAutomationAnswerSourceSchema: Schema<EvaluationFormQuestionAutomationAnswerSource> =
  s.object<EvaluationFormQuestionAutomationAnswerSource>(
    {
      sourceType: sourceTypeSchema,
      _keysMap: {
        sourceType: "SourceType",
      },
    },
    { additionalProperties: s.json() },
  );
