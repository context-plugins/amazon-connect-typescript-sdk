import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailRecipient = {
  /** Address of the email recipient. */
  address?: string;
  /** Display name of the email recipient. */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailRecipientSchema: Schema<EmailRecipient> = s.object<EmailRecipient>(
  {
    address: s.optional(s.string()),
    displayName: s.optional(s.string()),
    _keysMap: {
      address: "Address",
      displayName: "DisplayName",
    },
  },
  { additionalProperties: s.json() },
);
