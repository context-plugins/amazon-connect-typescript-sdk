import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditEventSchema, type AuditEvent } from "./audit-event.js";

export type GetCaseAuditEventsResponse = {
  /** The token for the next set of results. This is null if there are no more results to return. */
  nextToken?: string;
  /** A list of case audits where each represents a particular edit of the case. */
  auditEvents: AuditEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCaseAuditEventsResponseSchema: Schema<GetCaseAuditEventsResponse> =
  s.object<GetCaseAuditEventsResponse>(
    {
      nextToken: s.optional(s.string()),
      auditEvents: s.array(s.lazy(() => auditEventSchema)),
    },
    { additionalProperties: s.json() },
  );
