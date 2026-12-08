import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CaseSummary = {
  /** A unique identifier of the case. */
  caseId: string;
  /** A unique identifier of a template. */
  templateId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caseSummarySchema: Schema<CaseSummary> = s.object<CaseSummary>(
  {
    caseId: s.string(),
    templateId: s.string(),
  },
  { additionalProperties: s.json() },
);
