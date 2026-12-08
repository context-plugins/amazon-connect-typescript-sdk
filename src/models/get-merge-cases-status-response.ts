import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetMergeCasesStatusResponse = {
  /** The merge status of the case. */
  status: string;
  /** The unique identifier of the primary case of the merge. */
  primaryCaseId?: string;
  /** The unique identifiers of the secondary cases of the merge. */
  secondaryCaseIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMergeCasesStatusResponseSchema: Schema<GetMergeCasesStatusResponse> =
  s.object<GetMergeCasesStatusResponse>(
    {
      status: s.string(),
      primaryCaseId: s.optional(s.string()),
      secondaryCaseIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
