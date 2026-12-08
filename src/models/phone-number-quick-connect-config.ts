import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhoneNumberQuickConnectConfig = {
  /** The phone number in E.164 format. */
  phoneNumber: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberQuickConnectConfigSchema: Schema<PhoneNumberQuickConnectConfig> =
  s.object<PhoneNumberQuickConnectConfig>(
    {
      phoneNumber: s.string(),
      _keysMap: {
        phoneNumber: "PhoneNumber",
      },
    },
    { additionalProperties: s.json() },
  );
