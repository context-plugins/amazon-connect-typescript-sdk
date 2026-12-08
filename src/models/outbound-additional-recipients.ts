import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailAddressInfoSchema, type EmailAddressInfo } from "./email-address-info.js";

export type OutboundAdditionalRecipients = {
  /**
   * Information about the additional CC email address recipients. Email recipients are limited to
   * 50 total addresses: 1 required recipient in the DestinationEmailAddress field and up to 49
   * recipients in the 'CcEmailAddresses' field.
   */
  ccEmailAddresses?: EmailAddressInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundAdditionalRecipientsSchema: Schema<OutboundAdditionalRecipients> =
  s.object<OutboundAdditionalRecipients>(
    {
      ccEmailAddresses: s.optional(s.array(s.lazy(() => emailAddressInfoSchema))),
      _keysMap: {
        ccEmailAddresses: "CcEmailAddresses",
      },
    },
    { additionalProperties: s.json() },
  );
