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
import { latestValidationStatusSchema, type LatestValidationStatus } from "./latest-validation-status.js";
import {
  statusAmazonConnectServiceEvaluationFormsApiSchema,
  type StatusAmazonConnectServiceEvaluationFormsApi,
} from "./status-amazon-connect-service-evaluation-forms-api.js";

export type EvaluationForm = {
  /** The unique identifier for the evaluation form. */
  evaluationFormId: string;
  /** A version of the evaluation form. */
  evaluationFormVersion: number;
  /** The flag indicating whether the evaluation form is locked for changes. */
  locked: boolean;
  /** The Amazon Resource Name (ARN) for the evaluation form resource. */
  evaluationFormArn: string;
  /** A title of the evaluation form. */
  title: string;
  /** The description of the evaluation form. */
  description?: string;
  /** The status of the evaluation form. */
  status: StatusAmazonConnectServiceEvaluationFormsApi;
  /**
   * Items that are part of the evaluation form. The total number of sections and questions must not
   * exceed 100 each. Questions must be contained in a section.
   */
  items: EvaluationFormItem[];
  scoringStrategy?: EvaluationFormScoringStrategy;
  /** The timestamp for when the evaluation form was created. */
  createdTime: Date;
  /** The Amazon Resource Name (ARN) of the user who created the evaluation form. */
  createdBy: string;
  /** The timestamp for when the evaluation form was last updated. */
  lastModifiedTime: Date;
  /** The Amazon Resource Name (ARN) of the user who last updated the evaluation form. */
  lastModifiedBy: string;
  autoEvaluationConfiguration?: EvaluationFormAutoEvaluationConfiguration;
  reviewConfiguration?: EvaluationReviewConfiguration;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  targetConfiguration?: EvaluationFormTargetConfiguration;
  languageConfiguration?: EvaluationFormLanguageConfiguration;
  /**
   * The status of the most recent validation run for this evaluation form. Valid values:
   * IN_PROGRESS, COMPLETED, FAILED.
   */
  latestValidationStatus?: LatestValidationStatus;
  /** The timestamp when the most recent validation was started for this evaluation form. */
  lastValidationTime?: Date;
  /**
   * The AI version to use for the evaluation form. This specifies which AI model version is used
   * for automated evaluations.
   */
  aiVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormSchema: Schema<EvaluationForm> = s.object<EvaluationForm>(
  {
    evaluationFormId: s.string(),
    evaluationFormVersion: s.int(),
    locked: s.boolean(),
    evaluationFormArn: s.string(),
    title: s.string(),
    description: s.optional(s.string()),
    status: statusAmazonConnectServiceEvaluationFormsApiSchema,
    items: s.array(s.lazy(() => evaluationFormItemSchema)),
    scoringStrategy: s.optional(s.lazy(() => evaluationFormScoringStrategySchema)),
    createdTime: s.dateTime(),
    createdBy: s.string(),
    lastModifiedTime: s.dateTime(),
    lastModifiedBy: s.string(),
    autoEvaluationConfiguration: s.optional(s.lazy(() => evaluationFormAutoEvaluationConfigurationSchema)),
    reviewConfiguration: s.optional(s.lazy(() => evaluationReviewConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    targetConfiguration: s.optional(s.lazy(() => evaluationFormTargetConfigurationSchema)),
    languageConfiguration: s.optional(s.lazy(() => evaluationFormLanguageConfigurationSchema)),
    latestValidationStatus: s.optional(s.lazy(() => latestValidationStatusSchema)),
    lastValidationTime: s.optional(s.dateTime()),
    aiVersion: s.optional(s.string()),
    _keysMap: {
      evaluationFormId: "EvaluationFormId",
      evaluationFormVersion: "EvaluationFormVersion",
      locked: "Locked",
      evaluationFormArn: "EvaluationFormArn",
      title: "Title",
      description: "Description",
      status: "Status",
      items: "Items",
      scoringStrategy: "ScoringStrategy",
      createdTime: "CreatedTime",
      createdBy: "CreatedBy",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedBy: "LastModifiedBy",
      autoEvaluationConfiguration: "AutoEvaluationConfiguration",
      reviewConfiguration: "ReviewConfiguration",
      tags: "Tags",
      targetConfiguration: "TargetConfiguration",
      languageConfiguration: "LanguageConfiguration",
      latestValidationStatus: "LatestValidationStatus",
      lastValidationTime: "LastValidationTime",
      aiVersion: "AIVersion",
    },
  },
  { additionalProperties: s.json() },
);
