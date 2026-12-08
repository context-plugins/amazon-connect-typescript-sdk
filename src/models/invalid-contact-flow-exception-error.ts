import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { problemDetailSchema, type ProblemDetail } from "./problem-detail.js";

export type InvalidContactFlowExceptionError = {
  /** The problems with the flow. Please fix before trying again. */
  problems?: ProblemDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidContactFlowExceptionErrorSchema: Schema<InvalidContactFlowExceptionError> =
  s.object<InvalidContactFlowExceptionError>(
    {
      problems: s.optional(s.array(s.lazy(() => problemDetailSchema))),
    },
    { additionalProperties: s.json() },
  );
