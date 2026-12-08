import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsListCasesForContactRequest = {
  /** A unique identifier of a contact in Connect Customer. */
  contactArn: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsListCasesForContactRequestSchema: Schema<DomainsListCasesForContactRequest> =
  s.object<DomainsListCasesForContactRequest>(
    {
      contactArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
