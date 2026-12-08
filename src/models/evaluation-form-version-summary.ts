import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusEvaluationFormVersionSummarySchema,
  type StatusEvaluationFormVersionSummary,
} from "./status-evaluation-form-version-summary.js";

export type EvaluationFormVersionSummary = {
  /** The Amazon Resource Name (ARN) for the evaluation form resource. */
  evaluationFormArn: string;
  /** The unique identifier for the evaluation form. */
  evaluationFormId: string;
  /** A version of the evaluation form. */
  evaluationFormVersion: number;
  /** The flag indicating whether the evaluation form is locked for changes. */
  locked: boolean;
  /** The status of the evaluation form. */
  status: StatusEvaluationFormVersionSummary;
  /** The timestamp for when the evaluation form was created. */
  createdTime: Date;
  /** The Amazon Resource Name (ARN) of the user who created the evaluation form. */
  createdBy: string;
  /** The timestamp for when the evaluation form was last updated. */
  lastModifiedTime: Date;
  /** The Amazon Resource Name (ARN) of the user who last updated the evaluation form. */
  lastModifiedBy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormVersionSummarySchema: Schema<EvaluationFormVersionSummary> =
  s.object<EvaluationFormVersionSummary>(
    {
      evaluationFormArn: s.string(),
      evaluationFormId: s.string(),
      evaluationFormVersion: s.int(),
      locked: s.boolean(),
      status: statusEvaluationFormVersionSummarySchema,
      createdTime: s.dateTime(),
      createdBy: s.string(),
      lastModifiedTime: s.dateTime(),
      lastModifiedBy: s.string(),
      _keysMap: {
        evaluationFormArn: "EvaluationFormArn",
        evaluationFormId: "EvaluationFormId",
        evaluationFormVersion: "EvaluationFormVersion",
        locked: "Locked",
        status: "Status",
        createdTime: "CreatedTime",
        createdBy: "CreatedBy",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedBy: "LastModifiedBy",
      },
    },
    { additionalProperties: s.json() },
  );
