import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CaseIdentifier = {
  /** The unique identifier of the case. */
  caseId?: string;
  /**
   * The reference number of the case. Reference numbers aren't guaranteed to be unique.
   * BatchUpdateCase and BatchCreateRelatedItem don't return this value.
   */
  referenceNumber?: string;
  /**
   * The reference ID of the case. Cases created before reference IDs were available don't have one.
   */
  referenceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caseIdentifierSchema: Schema<CaseIdentifier> = s.object<CaseIdentifier>(
  {
    caseId: s.optional(s.string()),
    referenceNumber: s.optional(s.string()),
    referenceId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
