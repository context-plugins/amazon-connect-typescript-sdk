import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationFormSummary = {
  /** The unique identifier for the evaluation form. */
  evaluationFormId: string;
  /** The Amazon Resource Name (ARN) for the evaluation form resource. */
  evaluationFormArn: string;
  /** A title of the evaluation form. */
  title: string;
  /** The timestamp for when the evaluation form was created. */
  createdTime: Date;
  /** The Amazon Resource Name (ARN) of the user who created the evaluation form. */
  createdBy: string;
  /** The timestamp for when the evaluation form was last updated. */
  lastModifiedTime: Date;
  /** The Amazon Resource Name (ARN) of the user who last updated the evaluation form. */
  lastModifiedBy: string;
  /** The timestamp for when the evaluation form was last activated. */
  lastActivatedTime?: Date;
  /** The Amazon Resource Name (ARN) of the user who last activated the evaluation form. */
  lastActivatedBy?: string;
  /** The version number of the latest evaluation form version. */
  latestVersion: number;
  /** The version of the active evaluation form version. */
  activeVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormSummarySchema: Schema<EvaluationFormSummary> = s.object<EvaluationFormSummary>(
  {
    evaluationFormId: s.string(),
    evaluationFormArn: s.string(),
    title: s.string(),
    createdTime: s.dateTime(),
    createdBy: s.string(),
    lastModifiedTime: s.dateTime(),
    lastModifiedBy: s.string(),
    lastActivatedTime: s.optional(s.dateTime()),
    lastActivatedBy: s.optional(s.string()),
    latestVersion: s.int(),
    activeVersion: s.optional(s.int()),
    _keysMap: {
      evaluationFormId: "EvaluationFormId",
      evaluationFormArn: "EvaluationFormArn",
      title: "Title",
      createdTime: "CreatedTime",
      createdBy: "CreatedBy",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedBy: "LastModifiedBy",
      lastActivatedTime: "LastActivatedTime",
      lastActivatedBy: "LastActivatedBy",
      latestVersion: "LatestVersion",
      activeVersion: "ActiveVersion",
    },
  },
  { additionalProperties: s.json() },
);
