import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailAddressInfoSchema, type EmailAddressInfo } from "./email-address-info.js";

export type NullableAdditionalRecipients = {
  /**
   * The additional CC email address recipients. You can specify up to 50 addresses. Provide an
   * empty list to clear the existing CC recipients.
   */
  ccEmailAddresses?: EmailAddressInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nullableAdditionalRecipientsSchema: Schema<NullableAdditionalRecipients> =
  s.object<NullableAdditionalRecipients>(
    {
      ccEmailAddresses: s.optional(s.array(s.lazy(() => emailAddressInfoSchema))),
      _keysMap: {
        ccEmailAddresses: "CcEmailAddresses",
      },
    },
    { additionalProperties: s.json() },
  );
