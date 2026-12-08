import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationAnswerOutputSchema, type EvaluationAnswerOutput } from "./evaluation-answer-output.js";
import { evaluationMetadataSchema, type EvaluationMetadata } from "./evaluation-metadata.js";
import { evaluationNoteSchema, type EvaluationNote } from "./evaluation-note.js";
import { evaluationScoreSchema, type EvaluationScore } from "./evaluation-score.js";
import { evaluationTypeSchema, type EvaluationType } from "./evaluation-type.js";
import { statusDraftSchema, type StatusDraft } from "./status-draft.js";

export type Evaluation = {
  /** A unique identifier for the contact evaluation. */
  evaluationId: string;
  /** The Amazon Resource Name (ARN) for the contact evaluation resource. */
  evaluationArn: string;
  metadata: EvaluationMetadata;
  /** A map of question identifiers to answer value. */
  answers: Record<string, EvaluationAnswerOutput>;
  /** A map of question identifiers to note value. */
  notes: Record<string, EvaluationNote>;
  /** The status of the contact evaluation. */
  status: StatusDraft;
  /** A map of item (section or question) identifiers to score value. */
  scores?: Record<string, EvaluationScore>;
  /** The timestamp for when the evaluation was created. */
  createdTime: Date;
  /** The timestamp for when the evaluation was last updated. */
  lastModifiedTime: Date;
  /** Type of the evaluation. */
  evaluationType?: EvaluationType;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationSchema: Schema<Evaluation> = s.object<Evaluation>(
  {
    evaluationId: s.string(),
    evaluationArn: s.string(),
    metadata: evaluationMetadataSchema,
    answers: s.record(
      s.string(),
      s.lazy(() => evaluationAnswerOutputSchema),
    ),
    notes: s.record(
      s.string(),
      s.lazy(() => evaluationNoteSchema),
    ),
    status: statusDraftSchema,
    scores: s.optional(
      s.record(
        s.string(),
        s.lazy(() => evaluationScoreSchema),
      ),
    ),
    createdTime: s.dateTime(),
    lastModifiedTime: s.dateTime(),
    evaluationType: s.optional(s.lazy(() => evaluationTypeSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      evaluationId: "EvaluationId",
      evaluationArn: "EvaluationArn",
      metadata: "Metadata",
      answers: "Answers",
      notes: "Notes",
      status: "Status",
      scores: "Scores",
      createdTime: "CreatedTime",
      lastModifiedTime: "LastModifiedTime",
      evaluationType: "EvaluationType",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
