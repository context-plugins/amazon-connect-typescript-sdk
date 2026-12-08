import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WhatsAppChannelSubtypeParameters = {
  destinationPhoneNumber: string;
  connectSourcePhoneNumberArn?: string;
  templateArn?: string;
  templateParameters: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const whatsAppChannelSubtypeParametersSchema: Schema<WhatsAppChannelSubtypeParameters> =
  s.object<WhatsAppChannelSubtypeParameters>(
    {
      destinationPhoneNumber: s.string(),
      connectSourcePhoneNumberArn: s.optional(s.string()),
      templateArn: s.optional(s.string()),
      templateParameters: s.record(s.string(), s.string()),
    },
    { additionalProperties: s.json() },
  );
