import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { voiceidDomainSummarySchema, type VoiceidDomainSummary } from "./voiceid-domain-summary.js";

export type VoiceidListDomainsResponse = {
  /** A list containing details about each domain in the Amazon Web Services account. */
  domainSummaries?: VoiceidDomainSummary[];
  /**
   * If NextToken is returned, there are more results available. The value of NextToken is a unique
   * pagination token for each page. Make the call again using the returned token to retrieve the
   * next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const voiceidListDomainsResponseSchema: Schema<VoiceidListDomainsResponse> =
  s.object<VoiceidListDomainsResponse>(
    {
      domainSummaries: s.optional(s.array(s.lazy(() => voiceidDomainSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        domainSummaries: "DomainSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
