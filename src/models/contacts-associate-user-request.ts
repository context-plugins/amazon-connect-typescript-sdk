import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsAssociateUserRequest = {
  /** The identifier for the user. This can be the ID or the ARN of the user. */
  userId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsAssociateUserRequestSchema: Schema<ContactsAssociateUserRequest> =
  s.object<ContactsAssociateUserRequest>(
    {
      userId: s.string(),
      _keysMap: {
        userId: "UserId",
      },
    },
    { additionalProperties: s.json() },
  );
