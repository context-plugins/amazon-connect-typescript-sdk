import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoEvaluationStatusEvaluationSummarySchema,
  type AutoEvaluationStatusEvaluationSummary,
} from "./auto-evaluation-status-evaluation-summary.js";
import {
  evaluationAcknowledgementSummarySchema,
  type EvaluationAcknowledgementSummary,
} from "./evaluation-acknowledgement-summary.js";
import {
  evaluationContactParticipantSchema,
  type EvaluationContactParticipant,
} from "./evaluation-contact-participant.js";
import { evaluationScoreSchema, type EvaluationScore } from "./evaluation-score.js";
import { evaluationTypeSchema, type EvaluationType } from "./evaluation-type.js";
import { statusDraftSchema, type StatusDraft } from "./status-draft.js";

export type EvaluationSummary = {
  /** A unique identifier for the contact evaluation. */
  evaluationId: string;
  /** The Amazon Resource Name (ARN) for the contact evaluation resource. */
  evaluationArn: string;
  /** A title of the evaluation form. */
  evaluationFormTitle: string;
  /** The unique identifier for the evaluation form. */
  evaluationFormId: string;
  /** The calibration session ID that this evaluation belongs to. */
  calibrationSessionId?: string;
  /** The status of the contact evaluation. */
  status: StatusDraft;
  /** Whether automated evaluation is enabled. */
  autoEvaluationEnabled?: boolean;
  /** The status of the contact auto evaluation. */
  autoEvaluationStatus?: AutoEvaluationStatusEvaluationSummary;
  /** The Amazon Resource Name (ARN) of the user who last updated the evaluation. */
  evaluatorArn: string;
  score?: EvaluationScore;
  acknowledgement?: EvaluationAcknowledgementSummary;
  /** Type of the evaluation. */
  evaluationType?: EvaluationType;
  /** The timestamp for when the evaluation was created. */
  createdTime: Date;
  /** The timestamp for when the evaluation was last updated. */
  lastModifiedTime: Date;
  contactParticipant?: EvaluationContactParticipant;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationSummarySchema: Schema<EvaluationSummary> = s.object<EvaluationSummary>(
  {
    evaluationId: s.string(),
    evaluationArn: s.string(),
    evaluationFormTitle: s.string(),
    evaluationFormId: s.string(),
    calibrationSessionId: s.optional(s.string()),
    status: statusDraftSchema,
    autoEvaluationEnabled: s.optional(s.boolean()),
    autoEvaluationStatus: s.optional(s.lazy(() => autoEvaluationStatusEvaluationSummarySchema)),
    evaluatorArn: s.string(),
    score: s.optional(s.lazy(() => evaluationScoreSchema)),
    acknowledgement: s.optional(s.lazy(() => evaluationAcknowledgementSummarySchema)),
    evaluationType: s.optional(s.lazy(() => evaluationTypeSchema)),
    createdTime: s.dateTime(),
    lastModifiedTime: s.dateTime(),
    contactParticipant: s.optional(s.lazy(() => evaluationContactParticipantSchema)),
    _keysMap: {
      evaluationId: "EvaluationId",
      evaluationArn: "EvaluationArn",
      evaluationFormTitle: "EvaluationFormTitle",
      evaluationFormId: "EvaluationFormId",
      calibrationSessionId: "CalibrationSessionId",
      status: "Status",
      autoEvaluationEnabled: "AutoEvaluationEnabled",
      autoEvaluationStatus: "AutoEvaluationStatus",
      evaluatorArn: "EvaluatorArn",
      score: "Score",
      acknowledgement: "Acknowledgement",
      evaluationType: "EvaluationType",
      createdTime: "CreatedTime",
      lastModifiedTime: "LastModifiedTime",
      contactParticipant: "ContactParticipant",
    },
  },
  { additionalProperties: s.json() },
);
