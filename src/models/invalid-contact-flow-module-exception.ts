import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { problemDetailSchema, type ProblemDetail } from "./problem-detail.js";

export type InvalidContactFlowModuleException = {
  problems?: ProblemDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidContactFlowModuleExceptionSchema: Schema<InvalidContactFlowModuleException> =
  s.object<InvalidContactFlowModuleException>(
    {
      problems: s.optional(s.array(s.lazy(() => problemDetailSchema))),
      _keysMap: {
        problems: "Problems",
      },
    },
    { additionalProperties: s.json() },
  );
