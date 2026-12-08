import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseIdentifierSchema, type CaseIdentifier } from "./case-identifier.js";

export type BatchUpdateCaseErrorEntry = {
  caseIdentifier: CaseIdentifier;
  /** The error code. For possible values, see failedCases. */
  errorCode: string;
  /** A message that describes the error. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateCaseErrorEntrySchema: Schema<BatchUpdateCaseErrorEntry> =
  s.object<BatchUpdateCaseErrorEntry>(
    {
      caseIdentifier: caseIdentifierSchema,
      errorCode: s.string(),
      errorMessage: s.string(),
    },
    { additionalProperties: s.json() },
  );
