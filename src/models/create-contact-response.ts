import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateContactResponse = {
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId?: string;
  /** The Amazon Resource Name (ARN) of the created contact. */
  contactArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContactResponseSchema: Schema<CreateContactResponse> = s.object<CreateContactResponse>(
  {
    contactId: s.optional(s.string()),
    contactArn: s.optional(s.string()),
    _keysMap: {
      contactId: "ContactId",
      contactArn: "ContactArn",
    },
  },
  { additionalProperties: s.json() },
);
