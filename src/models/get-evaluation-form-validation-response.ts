import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormValidationFindingSchema,
  type EvaluationFormValidationFinding,
} from "./evaluation-form-validation-finding.js";
import {
  statusGetEvaluationFormValidationResponseSchema,
  type StatusGetEvaluationFormValidationResponse,
} from "./status-get-evaluation-form-validation-response.js";

export type GetEvaluationFormValidationResponse = {
  /** The current status of the validation process. Valid values: IN_PROGRESS, COMPLETED, FAILED. */
  status: StatusGetEvaluationFormValidationResponse;
  /** The reason the validation failed. This field is populated only when the status is FAILED. */
  failureReason?: string;
  /** The unique identifier for the evaluation form. */
  evaluationFormId: string;
  /** A version of the evaluation form. */
  evaluationFormVersion: number;
  /** The timestamp when the validation process was started. */
  startedTime: Date;
  /**
   * A list of findings from the validation process. Each finding identifies a structural issue or
   * quality improvement for the evaluation form, and may include a suggested fix. This field is
   * populated when the status is COMPLETED.
   */
  findings?: EvaluationFormValidationFinding[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEvaluationFormValidationResponseSchema: Schema<GetEvaluationFormValidationResponse> =
  s.object<GetEvaluationFormValidationResponse>(
    {
      status: statusGetEvaluationFormValidationResponseSchema,
      failureReason: s.optional(s.string()),
      evaluationFormId: s.string(),
      evaluationFormVersion: s.int(),
      startedTime: s.dateTime(),
      findings: s.optional(s.array(s.lazy(() => evaluationFormValidationFindingSchema))),
      _keysMap: {
        status: "Status",
        failureReason: "FailureReason",
        evaluationFormId: "EvaluationFormId",
        evaluationFormVersion: "EvaluationFormVersion",
        startedTime: "StartedTime",
        findings: "Findings",
      },
    },
    { additionalProperties: s.json() },
  );
