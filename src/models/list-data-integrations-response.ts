import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataIntegrationSummarySchema, type DataIntegrationSummary } from "./data-integration-summary.js";

export type ListDataIntegrationsResponse = {
  /** The DataIntegrations associated with this account. */
  dataIntegrations?: DataIntegrationSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataIntegrationsResponseSchema: Schema<ListDataIntegrationsResponse> =
  s.object<ListDataIntegrationsResponse>(
    {
      dataIntegrations: s.optional(s.array(s.lazy(() => dataIntegrationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        dataIntegrations: "DataIntegrations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
