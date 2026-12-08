import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseIdentifierSchema, type CaseIdentifier } from "./case-identifier.js";

export type BatchUpdateCaseSuccessEntry = {
  caseIdentifier: CaseIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateCaseSuccessEntrySchema: Schema<BatchUpdateCaseSuccessEntry> =
  s.object<BatchUpdateCaseSuccessEntry>(
    {
      caseIdentifier: caseIdentifierSchema,
    },
    { additionalProperties: s.json() },
  );
