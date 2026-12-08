import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSummarySchema, type DestinationSummary } from "./destination-summary.js";
import {
  stateAmazonConnectServiceEventStreamsApiSchema,
  type StateAmazonConnectServiceEventStreamsApi,
} from "./state-amazon-connect-service-event-streams-api.js";

export type EventStreamSummary = {
  /** The unique name of the domain. */
  domainName: string;
  /** The name of the event stream. */
  eventStreamName: string;
  /** A unique identifier for the event stream. */
  eventStreamArn: string;
  /** The operational state of destination stream for export. */
  state: StateAmazonConnectServiceEventStreamsApi;
  /** The timestamp when the State changed to STOPPED. */
  stoppedSince?: Date;
  destinationSummary?: DestinationSummary;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventStreamSummarySchema: Schema<EventStreamSummary> = s.object<EventStreamSummary>(
  {
    domainName: s.string(),
    eventStreamName: s.string(),
    eventStreamArn: s.string(),
    state: stateAmazonConnectServiceEventStreamsApiSchema,
    stoppedSince: s.optional(s.dateTime()),
    destinationSummary: s.optional(s.lazy(() => destinationSummarySchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      domainName: "DomainName",
      eventStreamName: "EventStreamName",
      eventStreamArn: "EventStreamArn",
      state: "State",
      stoppedSince: "StoppedSince",
      destinationSummary: "DestinationSummary",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
