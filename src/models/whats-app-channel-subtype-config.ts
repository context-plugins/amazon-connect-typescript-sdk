import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { whatsAppOutboundConfigSchema, type WhatsAppOutboundConfig } from "./whats-app-outbound-config.js";
import { whatsAppOutboundModeSchema, type WhatsAppOutboundMode } from "./whats-app-outbound-mode.js";

export type WhatsAppChannelSubtypeConfig = {
  capacity?: number;
  /** Exactly one member is set. */
  outboundMode: WhatsAppOutboundMode;
  defaultOutboundConfig: WhatsAppOutboundConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const whatsAppChannelSubtypeConfigSchema: Schema<WhatsAppChannelSubtypeConfig> =
  s.object<WhatsAppChannelSubtypeConfig>(
    {
      capacity: s.optional(s.float64()),
      outboundMode: whatsAppOutboundModeSchema,
      defaultOutboundConfig: whatsAppOutboundConfigSchema,
    },
    { additionalProperties: s.json() },
  );
