import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseIdentifierUnionSchema, type CaseIdentifierUnion } from "./case-identifier-union.js";

export type BatchUpdateCaseIdentifier = {
  /** Exactly one member is set. */
  caseIdentifier: CaseIdentifierUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateCaseIdentifierSchema: Schema<BatchUpdateCaseIdentifier> =
  s.object<BatchUpdateCaseIdentifier>(
    {
      caseIdentifier: caseIdentifierUnionSchema,
    },
    { additionalProperties: s.json() },
  );
