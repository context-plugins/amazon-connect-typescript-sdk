import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransferContactResponse = {
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId?: string;
  /** The Amazon Resource Name (ARN) of the contact. */
  contactArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transferContactResponseSchema: Schema<TransferContactResponse> =
  s.object<TransferContactResponse>(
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
