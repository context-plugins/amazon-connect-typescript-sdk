import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fraudsterSummarySchema, type FraudsterSummary } from "./fraudster-summary.js";

export type ListFraudstersResponse = {
  /** A list that contains details about each fraudster in the Amazon Web Services account. */
  fraudsterSummaries?: FraudsterSummary[];
  /**
   * If NextToken is returned, there are more results available. The value of NextToken is a unique
   * pagination token for each page. Make the call again using the returned token to retrieve the
   * next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFraudstersResponseSchema: Schema<ListFraudstersResponse> = s.object<ListFraudstersResponse>(
  {
    fraudsterSummaries: s.optional(s.array(s.lazy(() => fraudsterSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      fraudsterSummaries: "FraudsterSummaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
