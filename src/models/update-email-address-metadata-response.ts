import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateEmailAddressMetadataResponse = {
  /** The identifier of the email address. */
  emailAddressId?: string;
  /** The Amazon Resource Name (ARN) of the email address. */
  emailAddressArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEmailAddressMetadataResponseSchema: Schema<UpdateEmailAddressMetadataResponse> =
  s.object<UpdateEmailAddressMetadataResponse>(
    {
      emailAddressId: s.optional(s.string()),
      emailAddressArn: s.optional(s.string()),
      _keysMap: {
        emailAddressId: "EmailAddressId",
        emailAddressArn: "EmailAddressArn",
      },
    },
    { additionalProperties: s.json() },
  );
