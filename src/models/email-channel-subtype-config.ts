import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailOutboundConfigSchema, type EmailOutboundConfig } from "./email-outbound-config.js";
import { emailOutboundModeSchema, type EmailOutboundMode } from "./email-outbound-mode.js";

export type EmailChannelSubtypeConfig = {
  capacity?: number;
  /** Exactly one member is set. */
  outboundMode: EmailOutboundMode;
  defaultOutboundConfig: EmailOutboundConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailChannelSubtypeConfigSchema: Schema<EmailChannelSubtypeConfig> =
  s.object<EmailChannelSubtypeConfig>(
    {
      capacity: s.optional(s.float64()),
      outboundMode: emailOutboundModeSchema,
      defaultOutboundConfig: emailOutboundConfigSchema,
    },
    { additionalProperties: s.json() },
  );
