import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportPhoneNumberResponse = {
  /** A unique identifier for the phone number. */
  phoneNumberId?: string;
  /** The Amazon Resource Name (ARN) of the phone number. */
  phoneNumberArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importPhoneNumberResponseSchema: Schema<ImportPhoneNumberResponse> =
  s.object<ImportPhoneNumberResponse>(
    {
      phoneNumberId: s.optional(s.string()),
      phoneNumberArn: s.optional(s.string()),
      _keysMap: {
        phoneNumberId: "PhoneNumberId",
        phoneNumberArn: "PhoneNumberArn",
      },
    },
    { additionalProperties: s.json() },
  );
