import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chatEventSchema, type ChatEvent } from "./chat-event.js";
import { newSessionDetailsSchema, type NewSessionDetails } from "./new-session-details.js";

export type ChatIntegrationEventRequest = {
  /**
   * External identifier of chat customer participant, used in part to uniquely identify a chat. For
   * SMS, this is the E164 phone number of the chat customer participant.
   */
  sourceId: string;
  /**
   * Chat system identifier, used in part to uniquely identify chat. This is associated with the
   * Connect Customer instance and flow to be used to start chats. For Server Migration Service,
   * this is the phone number destination of inbound Server Migration Service messages represented
   * by an Amazon Web Services End User Messaging phone number ARN.
   */
  destinationId: string;
  /**
   * Classification of a channel. This is used in part to uniquely identify chat. Valid value:
   * ["connect:sms", connect:"WhatsApp"]
   */
  subtype?: string;
  event: ChatEvent;
  newSessionDetails?: NewSessionDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatIntegrationEventRequestSchema: Schema<ChatIntegrationEventRequest> =
  s.object<ChatIntegrationEventRequest>(
    {
      sourceId: s.string(),
      destinationId: s.string(),
      subtype: s.optional(s.string()),
      event: chatEventSchema,
      newSessionDetails: s.optional(s.lazy(() => newSessionDetailsSchema)),
      _keysMap: {
        sourceId: "SourceId",
        destinationId: "DestinationId",
        subtype: "Subtype",
        event: "Event",
        newSessionDetails: "NewSessionDetails",
      },
    },
    { additionalProperties: s.json() },
  );
