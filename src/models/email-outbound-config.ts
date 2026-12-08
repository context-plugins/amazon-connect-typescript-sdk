import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailOutboundConfig = {
  connectSourceEmailAddress: string;
  sourceEmailAddressDisplayName?: string;
  wisdomTemplateArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailOutboundConfigSchema: Schema<EmailOutboundConfig> = s.object<EmailOutboundConfig>(
  {
    connectSourceEmailAddress: s.string(),
    sourceEmailAddressDisplayName: s.optional(s.string()),
    wisdomTemplateArn: s.string(),
  },
  { additionalProperties: s.json() },
);
