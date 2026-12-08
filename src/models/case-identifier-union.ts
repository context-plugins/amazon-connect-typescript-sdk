import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type CaseIdentifierUnion = {
  /** The unique identifier of the case. */
  caseId?: string;
  /**
   * The reference ID of the case. Reference IDs are unique within a domain, and uniqueness isn't
   * case sensitive.
   */
  referenceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caseIdentifierUnionSchema: Schema<CaseIdentifierUnion> = s.object<CaseIdentifierUnion>(
  {
    caseId: s.optional(s.string()),
    referenceId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
