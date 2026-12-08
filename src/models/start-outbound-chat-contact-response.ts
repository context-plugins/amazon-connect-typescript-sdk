import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartOutboundChatContactResponse = {
  /** The identifier of this contact within the Connect Customer instance. */
  contactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startOutboundChatContactResponseSchema: Schema<StartOutboundChatContactResponse> =
  s.object<StartOutboundChatContactResponse>(
    {
      contactId: s.optional(s.string()),
      _keysMap: {
        contactId: "ContactId",
      },
    },
    { additionalProperties: s.json() },
  );
