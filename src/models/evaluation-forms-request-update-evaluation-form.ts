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

export type EvaluationFormsRequestUpdateEvaluationForm = {
  /** A version of the evaluation form to update. */
  evaluationFormVersion: number;
  /** A flag indicating whether the operation must create a new version. */
  createNewVersion?: boolean;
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
  reviewConfiguration?: EvaluationReviewConfiguration;
  /** A boolean flag indicating whether to update evaluation form to draft state. */
  asDraft?: boolean;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  targetConfiguration?: EvaluationFormTargetConfiguration;
  languageConfiguration?: EvaluationFormLanguageConfiguration;
  /**
   * The AI version to use for the evaluation form. This specifies which AI model version is used
   * for automated evaluations.
   */
  aiVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormsRequestUpdateEvaluationFormSchema: Schema<EvaluationFormsRequestUpdateEvaluationForm> =
  s.object<EvaluationFormsRequestUpdateEvaluationForm>(
    {
      evaluationFormVersion: s.int(),
      createNewVersion: s.optional(s.boolean()),
      title: s.string(),
      description: s.optional(s.string()),
      items: s.array(s.lazy(() => evaluationFormItemSchema)),
      scoringStrategy: s.optional(s.lazy(() => evaluationFormScoringStrategySchema)),
      autoEvaluationConfiguration: s.optional(s.lazy(() => evaluationFormAutoEvaluationConfigurationSchema)),
      reviewConfiguration: s.optional(s.lazy(() => evaluationReviewConfigurationSchema)),
      asDraft: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      targetConfiguration: s.optional(s.lazy(() => evaluationFormTargetConfigurationSchema)),
      languageConfiguration: s.optional(s.lazy(() => evaluationFormLanguageConfigurationSchema)),
      aiVersion: s.optional(s.string()),
      _keysMap: {
        evaluationFormVersion: "EvaluationFormVersion",
        createNewVersion: "CreateNewVersion",
        title: "Title",
        description: "Description",
        items: "Items",
        scoringStrategy: "ScoringStrategy",
        autoEvaluationConfiguration: "AutoEvaluationConfiguration",
        reviewConfiguration: "ReviewConfiguration",
        asDraft: "AsDraft",
        clientToken: "ClientToken",
        targetConfiguration: "TargetConfiguration",
        languageConfiguration: "LanguageConfiguration",
        aiVersion: "AIVersion",
      },
    },
    { additionalProperties: s.json() },
  );
