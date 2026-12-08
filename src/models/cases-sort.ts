import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CasesSort = {
  /** Unique identifier of a field. */
  fieldId: string;
  /** Whether results should be sorted in ascending or descending order. */
  sortOrder: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesSortSchema: Schema<CasesSort> = s.object<CasesSort>(
  {
    fieldId: s.string(),
    sortOrder: s.string(),
  },
  { additionalProperties: s.json() },
);
