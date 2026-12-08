import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventStreamDestinationDetailsSchema,
  type EventStreamDestinationDetails,
} from "./event-stream-destination-details.js";
import {
  stateAmazonConnectServiceEventStreamsApiSchema,
  type StateAmazonConnectServiceEventStreamsApi,
} from "./state-amazon-connect-service-event-streams-api.js";

export type GetEventStreamResponse = {
  /** The unique name of the domain. */
  domainName: string;
  /** A unique identifier for the event stream. */
  eventStreamArn: string;
  /** The timestamp of when the export was created. */
  createdAt: Date;
  /** The operational state of destination stream for export. */
  state: StateAmazonConnectServiceEventStreamsApi;
  /** The timestamp when the State changed to STOPPED. */
  stoppedSince?: Date;
  destinationDetails: EventStreamDestinationDetails;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventStreamResponseSchema: Schema<GetEventStreamResponse> = s.object<GetEventStreamResponse>(
  {
    domainName: s.string(),
    eventStreamArn: s.string(),
    createdAt: s.dateTime(),
    state: stateAmazonConnectServiceEventStreamsApiSchema,
    stoppedSince: s.optional(s.dateTime()),
    destinationDetails: eventStreamDestinationDetailsSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      domainName: "DomainName",
      eventStreamArn: "EventStreamArn",
      createdAt: "CreatedAt",
      state: "State",
      stoppedSince: "StoppedSince",
      destinationDetails: "DestinationDetails",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
