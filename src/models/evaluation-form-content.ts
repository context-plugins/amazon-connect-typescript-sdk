import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormAutoEvaluationConfigurationSchema,
  type EvaluationFormAutoEvaluationConfiguration,
} from "./evaluation-form-auto-evaluation-configuration.js";
import { evaluationFormItemSchema, type EvaluationFormItem } from "./evaluation-form-item.js";
import {
  evaluationFormLanguageConfigurationSchema,
  type EvaluationFormLanguageConfiguration,
} from "./evaluation-form-language-configuration.js";
import {
  evaluationFormScoringStrategySchema,
  type EvaluationFormScoringStrategy,
} from "./evaluation-form-scoring-strategy.js";
import {
  evaluationFormTargetConfigurationSchema,
  type EvaluationFormTargetConfiguration,
} from "./evaluation-form-target-configuration.js";
import {
  evaluationReviewConfigurationSchema,
  type EvaluationReviewConfiguration,
} from "./evaluation-review-configuration.js";

export type EvaluationFormContent = {
  /** A version of the evaluation form. */
  evaluationFormVersion: number;
  /** The unique identifier for the evaluation form. */
  evaluationFormId: string;
  /** The Amazon Resource Name (ARN) for the evaluation form resource. */
  evaluationFormArn: string;
  /** A title of the evaluation form. */
  title: string;
  /** The description of the evaluation form. */
  description?: string;
  /**
   * Items that are part of the evaluation form. The total number of sections and questions must not
   * exceed 100 each. Questions must be contained in a section.
   */
  items: EvaluationFormItem[];
  scoringStrategy?: EvaluationFormScoringStrategy;
  autoEvaluationConfiguration?: EvaluationFormAutoEvaluationConfiguration;
  targetConfiguration?: EvaluationFormTargetConfiguration;
  languageConfiguration?: EvaluationFormLanguageConfiguration;
  reviewConfiguration?: EvaluationReviewConfiguration;
  /**
   * The AI version to use for the evaluation form. This specifies which AI model version is used
   * for automated evaluations.
   */
  aiVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormContentSchema: Schema<EvaluationFormContent> = s.object<EvaluationFormContent>(
  {
    evaluationFormVersion: s.int(),
    evaluationFormId: s.string(),
    evaluationFormArn: s.string(),
    title: s.string(),
    description: s.optional(s.string()),
    items: s.array(s.lazy(() => evaluationFormItemSchema)),
    scoringStrategy: s.optional(s.lazy(() => evaluationFormScoringStrategySchema)),
    autoEvaluationConfiguration: s.optional(s.lazy(() => evaluationFormAutoEvaluationConfigurationSchema)),
    targetConfiguration: s.optional(s.lazy(() => evaluationFormTargetConfigurationSchema)),
    languageConfiguration: s.optional(s.lazy(() => evaluationFormLanguageConfigurationSchema)),
    reviewConfiguration: s.optional(s.lazy(() => evaluationReviewConfigurationSchema)),
    aiVersion: s.optional(s.string()),
    _keysMap: {
      evaluationFormVersion: "EvaluationFormVersion",
      evaluationFormId: "EvaluationFormId",
      evaluationFormArn: "EvaluationFormArn",
      title: "Title",
      description: "Description",
      items: "Items",
      scoringStrategy: "ScoringStrategy",
      autoEvaluationConfiguration: "AutoEvaluationConfiguration",
      targetConfiguration: "TargetConfiguration",
      languageConfiguration: "LanguageConfiguration",
      reviewConfiguration: "ReviewConfiguration",
      aiVersion: "AIVersion",
    },
  },
  { additionalProperties: s.json() },
);
