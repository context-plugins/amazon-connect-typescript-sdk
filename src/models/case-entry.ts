import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CaseEntry = {
  /** Unique identifier of the case in UUID format. */
  caseId?: string;
  /** A friendly number for the case. Reference numbers are not guaranteed to be unique. */
  caseReferenceNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caseEntrySchema: Schema<CaseEntry> = s.object<CaseEntry>(
  {
    caseId: s.optional(s.string()),
    caseReferenceNumber: s.optional(s.string()),
    _keysMap: {
      caseId: "CaseId",
      caseReferenceNumber: "CaseReferenceNumber",
    },
  },
  { additionalProperties: s.json() },
);
