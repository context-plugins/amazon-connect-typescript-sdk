import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoEvaluationDetailsSchema, type AutoEvaluationDetails } from "./auto-evaluation-details.js";
import {
  evaluationAcknowledgementSchema,
  type EvaluationAcknowledgement,
} from "./evaluation-acknowledgement.js";
import {
  evaluationContactParticipantSchema,
  type EvaluationContactParticipant,
} from "./evaluation-contact-participant.js";
import {
  evaluationReviewMetadataSchema,
  type EvaluationReviewMetadata,
} from "./evaluation-review-metadata.js";
import { evaluationScoreSchema, type EvaluationScore } from "./evaluation-score.js";

export type EvaluationMetadata = {
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId: string;
  /** The Amazon Resource Name (ARN) of the user who last updated the evaluation. */
  evaluatorArn: string;
  /** The identifier of the agent who performed the contact. */
  contactAgentId?: string;
  /** The calibration session ID that this evaluation belongs to. */
  calibrationSessionId?: string;
  score?: EvaluationScore;
  autoEvaluation?: AutoEvaluationDetails;
  acknowledgement?: EvaluationAcknowledgement;
  review?: EvaluationReviewMetadata;
  contactParticipant?: EvaluationContactParticipant;
  /** Identifier of the sampling job. */
  samplingJobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationMetadataSchema: Schema<EvaluationMetadata> = s.object<EvaluationMetadata>(
  {
    contactId: s.string(),
    evaluatorArn: s.string(),
    contactAgentId: s.optional(s.string()),
    calibrationSessionId: s.optional(s.string()),
    score: s.optional(s.lazy(() => evaluationScoreSchema)),
    autoEvaluation: s.optional(s.lazy(() => autoEvaluationDetailsSchema)),
    acknowledgement: s.optional(s.lazy(() => evaluationAcknowledgementSchema)),
    review: s.optional(s.lazy(() => evaluationReviewMetadataSchema)),
    contactParticipant: s.optional(s.lazy(() => evaluationContactParticipantSchema)),
    samplingJobId: s.optional(s.string()),
    _keysMap: {
      contactId: "ContactId",
      evaluatorArn: "EvaluatorArn",
      contactAgentId: "ContactAgentId",
      calibrationSessionId: "CalibrationSessionId",
      score: "Score",
      autoEvaluation: "AutoEvaluation",
      acknowledgement: "Acknowledgement",
      review: "Review",
      contactParticipant: "ContactParticipant",
      samplingJobId: "SamplingJobId",
    },
  },
  { additionalProperties: s.json() },
);
