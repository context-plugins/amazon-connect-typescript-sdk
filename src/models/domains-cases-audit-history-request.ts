import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsCasesAuditHistoryRequest = {
  /** The maximum number of audit events to return. When no value is provided, 25 is the default. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCasesAuditHistoryRequestSchema: Schema<DomainsCasesAuditHistoryRequest> =
  s.object<DomainsCasesAuditHistoryRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
