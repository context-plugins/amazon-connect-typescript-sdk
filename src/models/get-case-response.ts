import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesFieldValueSchema, type CasesFieldValue } from "./cases-field-value.js";

export type GetCaseResponse = {
  /** A list of detailed field information. */
  fields: CasesFieldValue[];
  /** A unique identifier of a template. */
  templateId: string;
  /** The token for the next set of results. This is null if there are no more results to return. */
  nextToken?: string;
  /**
   * A map of key-value pairs that represent tags on a resource. Tags are used to organize, track,
   * or control access for this resource.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCaseResponseSchema: Schema<GetCaseResponse> = s.object<GetCaseResponse>(
  {
    fields: s.array(s.lazy(() => casesFieldValueSchema)),
    templateId: s.string(),
    nextToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
