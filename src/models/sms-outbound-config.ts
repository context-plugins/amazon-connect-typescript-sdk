import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SmsOutboundConfig = {
  connectSourcePhoneNumberArn: string;
  wisdomTemplateArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smsOutboundConfigSchema: Schema<SmsOutboundConfig> = s.object<SmsOutboundConfig>(
  {
    connectSourcePhoneNumberArn: s.string(),
    wisdomTemplateArn: s.string(),
  },
  { additionalProperties: s.json() },
);
