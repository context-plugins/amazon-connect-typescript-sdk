import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseIdentifierUnionSchema, type CaseIdentifierUnion } from "./case-identifier-union.js";

export type BatchCreateRelatedItemIdentifier = {
  /** Exactly one member is set. */
  caseIdentifier: CaseIdentifierUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateRelatedItemIdentifierSchema: Schema<BatchCreateRelatedItemIdentifier> =
  s.object<BatchCreateRelatedItemIdentifier>(
    {
      caseIdentifier: caseIdentifierUnionSchema,
    },
    { additionalProperties: s.json() },
  );
