import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormValidationFindingItemSchema,
  type EvaluationFormValidationFindingItem,
} from "./evaluation-form-validation-finding-item.js";
import { severitySchema, type Severity } from "./severity.js";

export type EvaluationFormValidationFinding = {
  /** A code that identifies the type of validation issue found. */
  issueCode: string;
  /** A list of evaluation form items affected by this finding. */
  items?: EvaluationFormValidationFindingItem[];
  /** A description of the validation issue. */
  description: string;
  /** A suggested fix for the validation issue. */
  suggestion?: string;
  /** The severity of the finding. Valid values: WARNING, ERROR. */
  severity: Severity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormValidationFindingSchema: Schema<EvaluationFormValidationFinding> =
  s.object<EvaluationFormValidationFinding>(
    {
      issueCode: s.string(),
      items: s.optional(s.array(s.lazy(() => evaluationFormValidationFindingItemSchema))),
      description: s.string(),
      suggestion: s.optional(s.string()),
      severity: severitySchema,
      _keysMap: {
        issueCode: "IssueCode",
        items: "Items",
        description: "Description",
        suggestion: "Suggestion",
        severity: "Severity",
      },
    },
    { additionalProperties: s.json() },
  );
