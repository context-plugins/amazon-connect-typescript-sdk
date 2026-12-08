import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoEvaluationStatusEvaluationSummarySchema,
  type AutoEvaluationStatusEvaluationSummary,
} from "./auto-evaluation-status-evaluation-summary.js";
import {
  contactParticipantRoleAmazonConnectServiceOperationsApiSchema,
  type ContactParticipantRoleAmazonConnectServiceOperationsApi,
} from "./contact-participant-role-amazon-connect-service-operations-api.js";
import {
  performanceCategoryAmazonConnectServiceOperationsApiSchema,
  type PerformanceCategoryAmazonConnectServiceOperationsApi,
} from "./performance-category-amazon-connect-service-operations-api.js";

export type EvaluationSearchMetadata = {
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId: string;
  /** The Amazon Resource Name (ARN) of the person who evaluated the contact. */
  evaluatorArn: string;
  /** The unique ID of the agent who handled the contact. */
  contactAgentId?: string;
  /** The calibration session ID that this evaluation belongs to. */
  calibrationSessionId?: string;
  /** The total evaluation score expressed as a percentage. */
  scorePercentage?: number;
  /**
   * The flag that marks the item as automatic fail. If the item or a child item gets an automatic
   * fail answer, this flag is true.
   */
  scoreAutomaticFail?: boolean;
  /** The flag to mark the item as not applicable for scoring. */
  scoreNotApplicable?: boolean;
  /** Whether auto-evaluation is enabled. */
  autoEvaluationEnabled?: boolean;
  /** The status of the contact auto evaluation. */
  autoEvaluationStatus?: AutoEvaluationStatusEvaluationSummary;
  /** When the evaluation was acknowledged by the agent. */
  acknowledgedTime?: Date;
  /** The agent who acknowledged the evaluation. */
  acknowledgedBy?: string;
  /** The comment from the agent when they acknowledged the evaluation. */
  acknowledgerComment?: string;
  /** Identifier of the sampling job. */
  samplingJobId?: string;
  /** Identifier for the review. */
  reviewId?: string;
  /** Role of a contact participant in the evaluation. */
  contactParticipantRole?: ContactParticipantRoleAmazonConnectServiceOperationsApi;
  /** Identifier for a contact participant in the evaluation. */
  contactParticipantId?: string;
  /** The points earned for the evaluation. */
  earnedPoints?: number;
  /** The maximum base points possible for the evaluation. */
  maxBasePoint?: number;
  /** The performance category for the evaluation score. */
  performanceCategory?: PerformanceCategoryAmazonConnectServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationSearchMetadataSchema: Schema<EvaluationSearchMetadata> =
  s.object<EvaluationSearchMetadata>(
    {
      contactId: s.string(),
      evaluatorArn: s.string(),
      contactAgentId: s.optional(s.string()),
      calibrationSessionId: s.optional(s.string()),
      scorePercentage: s.optional(s.float64()),
      scoreAutomaticFail: s.optional(s.boolean()),
      scoreNotApplicable: s.optional(s.boolean()),
      autoEvaluationEnabled: s.optional(s.boolean()),
      autoEvaluationStatus: s.optional(s.lazy(() => autoEvaluationStatusEvaluationSummarySchema)),
      acknowledgedTime: s.optional(s.dateTime()),
      acknowledgedBy: s.optional(s.string()),
      acknowledgerComment: s.optional(s.string()),
      samplingJobId: s.optional(s.string()),
      reviewId: s.optional(s.string()),
      contactParticipantRole: s.optional(
        s.lazy(() => contactParticipantRoleAmazonConnectServiceOperationsApiSchema),
      ),
      contactParticipantId: s.optional(s.string()),
      earnedPoints: s.optional(s.int()),
      maxBasePoint: s.optional(s.int()),
      performanceCategory: s.optional(
        s.lazy(() => performanceCategoryAmazonConnectServiceOperationsApiSchema),
      ),
      _keysMap: {
        contactId: "ContactId",
        evaluatorArn: "EvaluatorArn",
        contactAgentId: "ContactAgentId",
        calibrationSessionId: "CalibrationSessionId",
        scorePercentage: "ScorePercentage",
        scoreAutomaticFail: "ScoreAutomaticFail",
        scoreNotApplicable: "ScoreNotApplicable",
        autoEvaluationEnabled: "AutoEvaluationEnabled",
        autoEvaluationStatus: "AutoEvaluationStatus",
        acknowledgedTime: "AcknowledgedTime",
        acknowledgedBy: "AcknowledgedBy",
        acknowledgerComment: "AcknowledgerComment",
        samplingJobId: "SamplingJobId",
        reviewId: "ReviewId",
        contactParticipantRole: "ContactParticipantRole",
        contactParticipantId: "ContactParticipantId",
        earnedPoints: "EarnedPoints",
        maxBasePoint: "MaxBasePoint",
        performanceCategory: "PerformanceCategory",
      },
    },
    { additionalProperties: s.json() },
  );
