import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentStatusIdentifierSchema, type AgentStatusIdentifier } from "./agent-status-identifier.js";
import { channelDimensionsSchema, type ChannelDimensions } from "./channel-dimensions.js";
import { queueReferenceSchema, type QueueReference } from "./queue-reference.js";
import { routingProfileReferenceSchema, type RoutingProfileReference } from "./routing-profile-reference.js";

export type Dimensions = {
  queue?: QueueReference;
  /** The channel used for grouping and filters. */
  channel?: ChannelDimensions;
  routingProfile?: RoutingProfileReference;
  /** The expression of a step in a routing criteria. */
  routingStepExpression?: string;
  agentStatus?: AgentStatusIdentifier;
  /** The subtype of the channel used for the contact. */
  subtype?: string;
  /** The testing and simulation type */
  validationTestType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionsSchema: Schema<Dimensions> = s.object<Dimensions>(
  {
    queue: s.optional(s.lazy(() => queueReferenceSchema)),
    channel: s.optional(s.lazy(() => channelDimensionsSchema)),
    routingProfile: s.optional(s.lazy(() => routingProfileReferenceSchema)),
    routingStepExpression: s.optional(s.string()),
    agentStatus: s.optional(s.lazy(() => agentStatusIdentifierSchema)),
    subtype: s.optional(s.string()),
    validationTestType: s.optional(s.string()),
    _keysMap: {
      queue: "Queue",
      channel: "Channel",
      routingProfile: "RoutingProfile",
      routingStepExpression: "RoutingStepExpression",
      agentStatus: "AgentStatus",
      subtype: "Subtype",
      validationTestType: "ValidationTestType",
    },
  },
  { additionalProperties: s.json() },
);
