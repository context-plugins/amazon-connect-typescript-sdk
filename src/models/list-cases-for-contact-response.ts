import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseSummarySchema, type CaseSummary } from "./case-summary.js";

export type ListCasesForContactResponse = {
  /** A list of Case summary information. */
  cases: CaseSummary[];
  /** The token for the next set of results. This is null if there are no more results to return. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCasesForContactResponseSchema: Schema<ListCasesForContactResponse> =
  s.object<ListCasesForContactResponse>(
    {
      cases: s.array(s.lazy(() => caseSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
