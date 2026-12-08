import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoutingProfilesDefaultOutboundQueueRequest = {
  /** The identifier for the default outbound queue. */
  defaultOutboundQueueId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfilesDefaultOutboundQueueRequestSchema: Schema<RoutingProfilesDefaultOutboundQueueRequest> =
  s.object<RoutingProfilesDefaultOutboundQueueRequest>(
    {
      defaultOutboundQueueId: s.string(),
      _keysMap: {
        defaultOutboundQueueId: "DefaultOutboundQueueId",
      },
    },
    { additionalProperties: s.json() },
  );
