import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCaseResponse = {
  /** A unique identifier of the case. */
  caseId: string;
  /** The Amazon Resource Name (ARN) of the case. */
  caseArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCaseResponseSchema: Schema<CreateCaseResponse> = s.object<CreateCaseResponse>(
  {
    caseId: s.string(),
    caseArn: s.string(),
  },
  { additionalProperties: s.json() },
);
