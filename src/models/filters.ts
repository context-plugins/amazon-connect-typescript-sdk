import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelFiltersSchema, type ChannelFilters } from "./channel-filters.js";

export type Filters = {
  /**
   * The queues to use to filter the metrics. You should specify at least one queue, and can specify
   * up to 100 queues per request. The GetCurrentMetricsData API in particular requires a queue when
   * you include a Filter in your request.
   */
  queues?: string[];
  /** The channel to use to filter the metrics. */
  channels?: ChannelFilters[];
  /** A list of up to 100 routing profile IDs or ARNs. */
  routingProfiles?: string[];
  /**
   * A list of expressions as a filter, in which an expression is an object of a step in a routing
   * criteria. Accepts filter values up to 3,000 characters in length. Filter values are
   * case-sensitive. JSON object key order and whitespace may be arbitrary; array order and tree
   * structure must be preserved.
   */
  routingStepExpressions?: string[];
  /** A list of up to 50 agent status IDs or ARNs. */
  agentStatuses?: string[];
  /** A list of up to 10 subtypes can be provided. */
  subtypes?: string[];
  /** A list of up to 10 validationTestTypes can be provided. */
  validationTestTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filtersSchema: Schema<Filters> = s.object<Filters>(
  {
    queues: s.optional(s.array(s.string())),
    channels: s.optional(s.array(s.lazy(() => channelFiltersSchema))),
    routingProfiles: s.optional(s.array(s.string())),
    routingStepExpressions: s.optional(s.array(s.string())),
    agentStatuses: s.optional(s.array(s.string())),
    subtypes: s.optional(s.array(s.string())),
    validationTestTypes: s.optional(s.array(s.string())),
    _keysMap: {
      queues: "Queues",
      channels: "Channels",
      routingProfiles: "RoutingProfiles",
      routingStepExpressions: "RoutingStepExpressions",
      agentStatuses: "AgentStatuses",
      subtypes: "Subtypes",
      validationTestTypes: "ValidationTestTypes",
    },
  },
  { additionalProperties: s.json() },
);
