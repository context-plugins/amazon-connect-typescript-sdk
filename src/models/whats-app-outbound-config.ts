import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WhatsAppOutboundConfig = {
  connectSourcePhoneNumberArn: string;
  wisdomTemplateArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const whatsAppOutboundConfigSchema: Schema<WhatsAppOutboundConfig> = s.object<WhatsAppOutboundConfig>(
  {
    connectSourcePhoneNumberArn: s.string(),
    wisdomTemplateArn: s.string(),
  },
  { additionalProperties: s.json() },
);
