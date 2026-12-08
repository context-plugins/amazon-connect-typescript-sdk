import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { integrationSummarySchema, type IntegrationSummary } from "./integration-summary.js";

export type ListConnectInstanceIntegrationsResponse = {
  nextToken?: string;
  integrationSummaryList?: IntegrationSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectInstanceIntegrationsResponseSchema: Schema<ListConnectInstanceIntegrationsResponse> =
  s.object<ListConnectInstanceIntegrationsResponse>(
    {
      nextToken: s.optional(s.string()),
      integrationSummaryList: s.optional(s.array(s.lazy(() => integrationSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
