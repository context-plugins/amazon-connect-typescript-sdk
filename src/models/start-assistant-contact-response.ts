import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartAssistantContactResponse = {
  /** The identifier of the contact within the Connect Customer instance. */
  contactId?: string;
  /**
   * The identifier of the chat participant. The participant identifier remains the same throughout
   * the chat lifecycle.
   */
  participantId?: string;
  /**
   * The token that the chat participant uses with the CreateParticipantConnection operation. The
   * token remains valid for the lifetime of the chat participant.
   */
  participantToken?: string;
  /**
   * The identifier of the contact from which the chat continues, returned only for persistent
   * chats.
   */
  continuedFromContactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAssistantContactResponseSchema: Schema<StartAssistantContactResponse> =
  s.object<StartAssistantContactResponse>(
    {
      contactId: s.optional(s.string()),
      participantId: s.optional(s.string()),
      participantToken: s.optional(s.string()),
      continuedFromContactId: s.optional(s.string()),
      _keysMap: {
        contactId: "ContactId",
        participantId: "ParticipantId",
        participantToken: "ParticipantToken",
        continuedFromContactId: "ContinuedFromContactId",
      },
    },
    { additionalProperties: s.json() },
  );
