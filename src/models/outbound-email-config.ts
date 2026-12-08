import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutboundEmailConfig = {
  /** The identifier of the email address. */
  outboundEmailAddressId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundEmailConfigSchema: Schema<OutboundEmailConfig> = s.object<OutboundEmailConfig>(
  {
    outboundEmailAddressId: s.optional(s.string()),
    _keysMap: {
      outboundEmailAddressId: "OutboundEmailAddressId",
    },
  },
  { additionalProperties: s.json() },
);
