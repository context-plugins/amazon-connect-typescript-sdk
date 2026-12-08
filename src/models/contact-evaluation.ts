import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusContactEvaluationSchema, type StatusContactEvaluation } from "./status-contact-evaluation.js";

export type ContactEvaluation = {
  /** The FormId of the contact evaluation. */
  formId?: string;
  /** The Amazon Resource Name for the evaluation form. It is always present. */
  evaluationArn?: string;
  /** The status of the evaluation. */
  status?: StatusContactEvaluation;
  /** The date and time when the evaluation was started, in UTC time. */
  startTimestamp?: Date;
  /** The date and time when the evaluation was submitted, in UTC time. */
  endTimestamp?: Date;
  /** The date and time when the evaluation was deleted, in UTC time. */
  deleteTimestamp?: Date;
  /** The path where evaluation was exported. */
  exportLocation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactEvaluationSchema: Schema<ContactEvaluation> = s.object<ContactEvaluation>(
  {
    formId: s.optional(s.string()),
    evaluationArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusContactEvaluationSchema)),
    startTimestamp: s.optional(s.dateTime()),
    endTimestamp: s.optional(s.dateTime()),
    deleteTimestamp: s.optional(s.dateTime()),
    exportLocation: s.optional(s.string()),
    _keysMap: {
      formId: "FormId",
      evaluationArn: "EvaluationArn",
      status: "Status",
      startTimestamp: "StartTimestamp",
      endTimestamp: "EndTimestamp",
      deleteTimestamp: "DeleteTimestamp",
      exportLocation: "ExportLocation",
    },
  },
  { additionalProperties: s.json() },
);
