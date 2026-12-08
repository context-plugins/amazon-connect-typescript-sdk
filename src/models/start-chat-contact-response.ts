import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionCredentialsSchema, type ConnectionCredentials } from "./connection-credentials.js";
import { websocketSchema, type Websocket } from "./websocket.js";

export type StartChatContactResponse = {
  /** The identifier of this contact within the Connect Customer instance. */
  contactId?: string;
  /**
   * The identifier for a chat participant. The participantId for a chat participant is the same
   * throughout the chat lifecycle.
   */
  participantId?: string;
  /**
   * The token used by the chat participant to call CreateParticipantConnection. The participant
   * token is valid for the lifetime of a chat participant.
   */
  participantToken?: string;
  /**
   * The contactId from which a persistent chat session is started. This field is populated only for
   * persistent chats.
   */
  continuedFromContactId?: string;
  connectionCredentials?: ConnectionCredentials;
  websocket?: Websocket;
  /**
   * The identifier of the streaming configuration enabled with the chat. Returned only when the
   * request sets ChatStreamingConfiguration. Use this value to call StopContactStreaming.
   */
  streamingId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startChatContactResponseSchema: Schema<StartChatContactResponse> =
  s.object<StartChatContactResponse>(
    {
      contactId: s.optional(s.string()),
      participantId: s.optional(s.string()),
      participantToken: s.optional(s.string()),
      continuedFromContactId: s.optional(s.string()),
      connectionCredentials: s.optional(s.lazy(() => connectionCredentialsSchema)),
      websocket: s.optional(s.lazy(() => websocketSchema)),
      streamingId: s.optional(s.string()),
      _keysMap: {
        contactId: "ContactId",
        participantId: "ParticipantId",
        participantToken: "ParticipantToken",
        continuedFromContactId: "ContinuedFromContactId",
        connectionCredentials: "ConnectionCredentials",
        websocket: "Websocket",
        streamingId: "StreamingId",
      },
    },
    { additionalProperties: s.json() },
  );
