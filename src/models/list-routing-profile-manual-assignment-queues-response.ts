import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingProfileManualAssignmentQueueConfigSummarySchema,
  type RoutingProfileManualAssignmentQueueConfigSummary,
} from "./routing-profile-manual-assignment-queue-config-summary.js";

export type ListRoutingProfileManualAssignmentQueuesResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Information about the manual assignment queues associated with the routing profile. */
  routingProfileManualAssignmentQueueConfigSummaryList?: RoutingProfileManualAssignmentQueueConfigSummary[];
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRoutingProfileManualAssignmentQueuesResponseSchema: Schema<ListRoutingProfileManualAssignmentQueuesResponse> =
  s.object<ListRoutingProfileManualAssignmentQueuesResponse>(
    {
      nextToken: s.optional(s.string()),
      routingProfileManualAssignmentQueueConfigSummaryList: s.optional(
        s.array(s.lazy(() => routingProfileManualAssignmentQueueConfigSummarySchema)),
      ),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        nextToken: "NextToken",
        routingProfileManualAssignmentQueueConfigSummaryList:
          "RoutingProfileManualAssignmentQueueConfigSummaryList",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
