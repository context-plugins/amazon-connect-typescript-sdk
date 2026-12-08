import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingProfileQueueConfigSummarySchema,
  type RoutingProfileQueueConfigSummary,
} from "./routing-profile-queue-config-summary.js";

export type ListRoutingProfileQueuesResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Information about the routing profiles. */
  routingProfileQueueConfigSummaryList?: RoutingProfileQueueConfigSummary[];
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRoutingProfileQueuesResponseSchema: Schema<ListRoutingProfileQueuesResponse> =
  s.object<ListRoutingProfileQueuesResponse>(
    {
      nextToken: s.optional(s.string()),
      routingProfileQueueConfigSummaryList: s.optional(
        s.array(s.lazy(() => routingProfileQueueConfigSummarySchema)),
      ),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        nextToken: "NextToken",
        routingProfileQueueConfigSummaryList: "RoutingProfileQueueConfigSummaryList",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
