import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartOutboundEmailContactResponse = {
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startOutboundEmailContactResponseSchema: Schema<StartOutboundEmailContactResponse> =
  s.object<StartOutboundEmailContactResponse>(
    {
      contactId: s.optional(s.string()),
      _keysMap: {
        contactId: "ContactId",
      },
    },
    { additionalProperties: s.json() },
  );
