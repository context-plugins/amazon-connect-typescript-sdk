import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceEventStreamsApiSchema,
  type StatusAmazonConnectServiceEventStreamsApi,
} from "./status-amazon-connect-service-event-streams-api.js";

export type EventStreamDestinationDetails = {
  /**
   * The StreamARN of the destination to deliver profile events to. For example,
   * arn:aws:kinesis:region:account-id:stream/stream-name.
   */
  uri: string;
  /** The status of enabling the Kinesis stream as a destination for export. */
  status: StatusAmazonConnectServiceEventStreamsApi;
  /** The timestamp when the status last changed to UNHEALHY. */
  unhealthySince?: Date;
  /**
   * The human-readable string that corresponds to the error or success while enabling the streaming
   * destination.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventStreamDestinationDetailsSchema: Schema<EventStreamDestinationDetails> =
  s.object<EventStreamDestinationDetails>(
    {
      uri: s.string(),
      status: statusAmazonConnectServiceEventStreamsApiSchema,
      unhealthySince: s.optional(s.dateTime()),
      message: s.optional(s.string()),
      _keysMap: {
        uri: "Uri",
        status: "Status",
        unhealthySince: "UnhealthySince",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
