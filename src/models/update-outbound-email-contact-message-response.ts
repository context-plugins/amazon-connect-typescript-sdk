import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateOutboundEmailContactMessageResponse = {
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateOutboundEmailContactMessageResponseSchema: Schema<UpdateOutboundEmailContactMessageResponse> =
  s.object<UpdateOutboundEmailContactMessageResponse>(
    {
      contactId: s.string(),
      _keysMap: {
        contactId: "ContactId",
      },
    },
    { additionalProperties: s.json() },
  );
