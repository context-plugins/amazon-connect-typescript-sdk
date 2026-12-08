import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { layoutSummarySchema, type LayoutSummary } from "./layout-summary.js";

export type ListLayoutsResponse = {
  /** The layouts for the domain. */
  layouts: LayoutSummary[];
  /** The token for the next set of results. This is null if there are no more results to return. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLayoutsResponseSchema: Schema<ListLayoutsResponse> = s.object<ListLayoutsResponse>(
  {
    layouts: s.array(s.lazy(() => layoutSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
