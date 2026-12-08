import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailAddressInfoSchema, type EmailAddressInfo } from "./email-address-info.js";
import {
  outboundAdditionalRecipientsSchema,
  type OutboundAdditionalRecipients,
} from "./outbound-additional-recipients.js";
import { outboundEmailContentSchema, type OutboundEmailContent } from "./outbound-email-content.js";

export type ContactOutboundEmailRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId: string;
  fromEmailAddress?: EmailAddressInfo;
  destinationEmailAddress: EmailAddressInfo;
  additionalRecipients?: OutboundAdditionalRecipients;
  emailMessage: OutboundEmailContent;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactOutboundEmailRequestSchema: Schema<ContactOutboundEmailRequest> =
  s.object<ContactOutboundEmailRequest>(
    {
      instanceId: s.string(),
      contactId: s.string(),
      fromEmailAddress: s.optional(s.lazy(() => emailAddressInfoSchema)),
      destinationEmailAddress: emailAddressInfoSchema,
      additionalRecipients: s.optional(s.lazy(() => outboundAdditionalRecipientsSchema)),
      emailMessage: outboundEmailContentSchema,
      clientToken: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        contactId: "ContactId",
        fromEmailAddress: "FromEmailAddress",
        destinationEmailAddress: "DestinationEmailAddress",
        additionalRecipients: "AdditionalRecipients",
        emailMessage: "EmailMessage",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
