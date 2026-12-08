import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventIntegrationAssociationSchema,
  type EventIntegrationAssociation,
} from "./event-integration-association.js";

export type ListEventIntegrationAssociationsResponse = {
  /** The event integration associations. */
  eventIntegrationAssociations?: EventIntegrationAssociation[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventIntegrationAssociationsResponseSchema: Schema<ListEventIntegrationAssociationsResponse> =
  s.object<ListEventIntegrationAssociationsResponse>(
    {
      eventIntegrationAssociations: s.optional(s.array(s.lazy(() => eventIntegrationAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        eventIntegrationAssociations: "EventIntegrationAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
