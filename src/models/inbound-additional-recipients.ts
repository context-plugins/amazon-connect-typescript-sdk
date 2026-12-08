import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailAddressInfoSchema, type EmailAddressInfo } from "./email-address-info.js";

export type InboundAdditionalRecipients = {
  /**
   * The additional recipients information present in to list. You must have 1 required recipient
   * (DestinationEmailAddress). You can then specify up to 49 additional recipients (across
   * ToAddresses and CcAddresses), for a total of 50 recipients.
   */
  toAddresses?: EmailAddressInfo[];
  /**
   * The additional recipients information present in cc list. You must have 1 required recipient
   * (DestinationEmailAddress). You can then specify up to 49 additional recipients (across
   * ToAddresses and CcAddresses), for a total of 50 recipients.
   */
  ccAddresses?: EmailAddressInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inboundAdditionalRecipientsSchema: Schema<InboundAdditionalRecipients> =
  s.object<InboundAdditionalRecipients>(
    {
      toAddresses: s.optional(s.array(s.lazy(() => emailAddressInfoSchema))),
      ccAddresses: s.optional(s.array(s.lazy(() => emailAddressInfoSchema))),
      _keysMap: {
        toAddresses: "ToAddresses",
        ccAddresses: "CcAddresses",
      },
    },
    { additionalProperties: s.json() },
  );
