import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listIntegrationItemSchema, type ListIntegrationItem } from "./list-integration-item.js";

export type ListIntegrationsResponse = {
  /** The list of ListIntegrations instances. */
  items?: ListIntegrationItem[];
  /** The pagination token from the previous ListIntegrations API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIntegrationsResponseSchema: Schema<ListIntegrationsResponse> =
  s.object<ListIntegrationsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => listIntegrationItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
