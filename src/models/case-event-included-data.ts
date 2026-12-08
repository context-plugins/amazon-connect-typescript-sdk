import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldIdentifierSchema, type FieldIdentifier } from "./field-identifier.js";

export type CaseEventIncludedData = {
  /** List of field identifiers. */
  fields: FieldIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caseEventIncludedDataSchema: Schema<CaseEventIncludedData> = s.object<CaseEventIncludedData>(
  {
    fields: s.array(s.lazy(() => fieldIdentifierSchema)),
  },
  { additionalProperties: s.json() },
);
