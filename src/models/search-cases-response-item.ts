import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesFieldValueSchema, type CasesFieldValue } from "./cases-field-value.js";

export type SearchCasesResponseItem = {
  /** A unique identifier of the case. */
  caseId: string;
  /** A unique identifier of a template. */
  templateId: string;
  /** List of case field values. */
  fields: CasesFieldValue[];
  /**
   * A map of key-value pairs that represent tags on a resource. Tags are used to organize, track,
   * or control access for this resource.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchCasesResponseItemSchema: Schema<SearchCasesResponseItem> =
  s.object<SearchCasesResponseItem>(
    {
      caseId: s.string(),
      templateId: s.string(),
      fields: s.array(s.lazy(() => casesFieldValueSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
