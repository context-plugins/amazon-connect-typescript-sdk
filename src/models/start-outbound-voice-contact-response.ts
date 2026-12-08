import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartOutboundVoiceContactResponse = {
  /** The identifier of this contact within the Connect Customer instance. */
  contactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startOutboundVoiceContactResponseSchema: Schema<StartOutboundVoiceContactResponse> =
  s.object<StartOutboundVoiceContactResponse>(
    {
      contactId: s.optional(s.string()),
      _keysMap: {
        contactId: "ContactId",
      },
    },
    { additionalProperties: s.json() },
  );
