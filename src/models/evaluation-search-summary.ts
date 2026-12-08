import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationSearchMetadataSchema,
  type EvaluationSearchMetadata,
} from "./evaluation-search-metadata.js";
import { evaluationTypeSchema, type EvaluationType } from "./evaluation-type.js";
import {
  statusEvaluationSearchSummarySchema,
  type StatusEvaluationSearchSummary,
} from "./status-evaluation-search-summary.js";

export type EvaluationSearchSummary = {
  /** A unique identifier for the contact evaluation. */
  evaluationId: string;
  /** The Amazon Resource Name (ARN) for the contact evaluation resource. */
  evaluationArn: string;
  /** The unique identifier for the evaluation form. */
  evaluationFormId?: string;
  /** A version of the evaluation form. */
  evaluationFormVersion: number;
  /** Title of the evaluation form. */
  evaluationFormTitle?: string;
  metadata: EvaluationSearchMetadata;
  /** The status of the evaluation. */
  status: StatusEvaluationSearchSummary;
  /** Type of the evaluation. */
  evaluationType?: EvaluationType;
  /** The date and time when the evaluation was created, in UTC time. */
  createdTime: Date;
  /** The date and time when the evaluation was modified last time, in UTC time. */
  lastModifiedTime: Date;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationSearchSummarySchema: Schema<EvaluationSearchSummary> =
  s.object<EvaluationSearchSummary>(
    {
      evaluationId: s.string(),
      evaluationArn: s.string(),
      evaluationFormId: s.optional(s.string()),
      evaluationFormVersion: s.int(),
      evaluationFormTitle: s.optional(s.string()),
      metadata: evaluationSearchMetadataSchema,
      status: statusEvaluationSearchSummarySchema,
      evaluationType: s.optional(s.lazy(() => evaluationTypeSchema)),
      createdTime: s.dateTime(),
      lastModifiedTime: s.dateTime(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        evaluationId: "EvaluationId",
        evaluationArn: "EvaluationArn",
        evaluationFormId: "EvaluationFormId",
        evaluationFormVersion: "EvaluationFormVersion",
        evaluationFormTitle: "EvaluationFormTitle",
        metadata: "Metadata",
        status: "Status",
        evaluationType: "EvaluationType",
        createdTime: "CreatedTime",
        lastModifiedTime: "LastModifiedTime",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
