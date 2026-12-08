import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuccessfulRequest = {
  /** Request identifier provided in the API call in the ContactDataRequest to create a contact. */
  requestIdentifier?: string;
  /** The contactId of the contact that was created successfully. */
  contactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successfulRequestSchema: Schema<SuccessfulRequest> = s.object<SuccessfulRequest>(
  {
    requestIdentifier: s.optional(s.string()),
    contactId: s.optional(s.string()),
    _keysMap: {
      requestIdentifier: "RequestIdentifier",
      contactId: "ContactId",
    },
  },
  { additionalProperties: s.json() },
);
