import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoEvaluationStatusSchema, type AutoEvaluationStatus } from "./auto-evaluation-status.js";

export type AutoEvaluationDetails = {
  /** Whether automated evaluation is enabled. */
  autoEvaluationEnabled: boolean;
  /** The status of the contact auto-evaluation. */
  autoEvaluationStatus?: AutoEvaluationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoEvaluationDetailsSchema: Schema<AutoEvaluationDetails> = s.object<AutoEvaluationDetails>(
  {
    autoEvaluationEnabled: s.boolean(),
    autoEvaluationStatus: s.optional(s.lazy(() => autoEvaluationStatusSchema)),
    _keysMap: {
      autoEvaluationEnabled: "AutoEvaluationEnabled",
      autoEvaluationStatus: "AutoEvaluationStatus",
    },
  },
  { additionalProperties: s.json() },
);
