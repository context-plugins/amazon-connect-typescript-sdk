import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationFormItemSchema, type EvaluationFormItem } from "./evaluation-form-item.js";
import {
  evaluationFormScoreThresholdSchema,
  type EvaluationFormScoreThreshold,
} from "./evaluation-form-score-threshold.js";

export type EvaluationFormSection = {
  /** The title of the section. */
  title: string;
  /** The identifier of the section. An identifier must be unique within the evaluation form. */
  refId: string;
  /** The instructions of the section. */
  instructions?: string;
  /** The items of the section. */
  items: EvaluationFormItem[];
  /** The scoring weight of the section. */
  weight?: number;
  /** The flag to exclude the section from scoring. */
  isExcludedFromScoring?: boolean;
  /** The score thresholds for performance categories. */
  scoreThresholds?: EvaluationFormScoreThreshold[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormSectionSchema: Schema<EvaluationFormSection> = s.object<EvaluationFormSection>(
  {
    title: s.string(),
    refId: s.string(),
    instructions: s.optional(s.string()),
    items: s.array(s.lazy(() => evaluationFormItemSchema)),
    weight: s.optional(s.float64()),
    isExcludedFromScoring: s.optional(s.boolean()),
    scoreThresholds: s.optional(s.array(s.lazy(() => evaluationFormScoreThresholdSchema))),
    _keysMap: {
      title: "Title",
      refId: "RefId",
      instructions: "Instructions",
      items: "Items",
      weight: "Weight",
      isExcludedFromScoring: "IsExcludedFromScoring",
      scoreThresholds: "ScoreThresholds",
    },
  },
  { additionalProperties: s.json() },
);
