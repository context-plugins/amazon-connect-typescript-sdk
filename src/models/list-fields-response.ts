import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSummarySchema, type FieldSummary } from "./field-summary.js";

export type ListFieldsResponse = {
  /** List of detailed field information. */
  fields: FieldSummary[];
  /** The token for the next set of results. This is null if there are no more results to return. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFieldsResponseSchema: Schema<ListFieldsResponse> = s.object<ListFieldsResponse>(
  {
    fields: s.array(s.lazy(() => fieldSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
