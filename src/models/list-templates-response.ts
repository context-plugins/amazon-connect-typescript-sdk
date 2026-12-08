import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { templateSummarySchema, type TemplateSummary } from "./template-summary.js";

export type ListTemplatesResponse = {
  /** List of template summary objects. */
  templates: TemplateSummary[];
  /** The token for the next set of results. This is null if there are no more results to return. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTemplatesResponseSchema: Schema<ListTemplatesResponse> = s.object<ListTemplatesResponse>(
  {
    templates: s.array(s.lazy(() => templateSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
