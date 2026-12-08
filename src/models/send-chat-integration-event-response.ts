import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendChatIntegrationEventResponse = {
  /**
   * Identifier of chat contact used to handle integration event. This may be null if the
   * integration event is not valid without an already existing chat contact.
   */
  initialContactId?: string;
  /**
   * Whether handling the integration event resulted in creating a new chat or acting on existing
   * chat.
   */
  newChatCreated?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendChatIntegrationEventResponseSchema: Schema<SendChatIntegrationEventResponse> =
  s.object<SendChatIntegrationEventResponse>(
    {
      initialContactId: s.optional(s.string()),
      newChatCreated: s.optional(s.boolean()),
      _keysMap: {
        initialContactId: "InitialContactId",
        newChatCreated: "NewChatCreated",
      },
    },
    { additionalProperties: s.json() },
  );
