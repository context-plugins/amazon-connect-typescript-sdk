import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventIntegrationSchema, type EventIntegration } from "./event-integration.js";

export type ListEventIntegrationsResponse = {
  /** The event integrations. */
  eventIntegrations?: EventIntegration[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventIntegrationsResponseSchema: Schema<ListEventIntegrationsResponse> =
  s.object<ListEventIntegrationsResponse>(
    {
      eventIntegrations: s.optional(s.array(s.lazy(() => eventIntegrationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        eventIntegrations: "EventIntegrations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
