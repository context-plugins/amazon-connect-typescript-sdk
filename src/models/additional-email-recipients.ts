import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailRecipientSchema, type EmailRecipient } from "./email-recipient.js";

export type AdditionalEmailRecipients = {
  /** List of additional TO email recipients for an email contact. */
  toList?: EmailRecipient[];
  /** List of additional CC email recipients for an email contact. */
  ccList?: EmailRecipient[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const additionalEmailRecipientsSchema: Schema<AdditionalEmailRecipients> =
  s.object<AdditionalEmailRecipients>(
    {
      toList: s.optional(s.array(s.lazy(() => emailRecipientSchema))),
      ccList: s.optional(s.array(s.lazy(() => emailRecipientSchema))),
      _keysMap: {
        toList: "ToList",
        ccList: "CcList",
      },
    },
    { additionalProperties: s.json() },
  );
