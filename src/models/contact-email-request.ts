import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailAddressInfoSchema, type EmailAddressInfo } from "./email-address-info.js";
import { emailAttachmentSchema, type EmailAttachment } from "./email-attachment.js";
import {
  inboundAdditionalRecipientsSchema,
  type InboundAdditionalRecipients,
} from "./inbound-additional-recipients.js";
import { inboundEmailContentSchema, type InboundEmailContent } from "./inbound-email-content.js";
import { referenceSchema, type Reference } from "./reference.js";
import { segmentAttributeValueSchema, type SegmentAttributeValue } from "./segment-attribute-value.js";

export type ContactEmailRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  fromEmailAddress: EmailAddressInfo;
  /** The email address associated with the Connect Customer instance. */
  destinationEmailAddress: string;
  /** A description of the email contact. */
  description?: string;
  /**
   * A formatted URL that is shown to an agent in the Contact Control Panel (CCP). Emails can have
   * the following reference types at the time of creation: URL | NUMBER | STRING | DATE. EMAIL |
   * EMAIL_MESSAGE |ATTACHMENT are not a supported reference type during email creation.
   */
  references?: Record<string, Reference>;
  /** The name of a email that is shown to an agent in the Contact Control Panel (CCP). */
  name?: string;
  emailMessage: InboundEmailContent;
  additionalRecipients?: InboundAdditionalRecipients;
  /** List of S3 presigned URLs of email attachments and their file name. */
  attachments?: EmailAttachment[];
  /**
   * The identifier of the flow for initiating the emails. To see the ContactFlowId in the Connect
   * Customer admin website, on the navigation menu go to Routing, Flows. Choose the flow. On the
   * flow page, under the name of the flow, choose Show additional flow information. The
   * ContactFlowId is the last part of the ARN, shown here in bold:
   * arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/846ec553-a005-41c0-8341-xxxxxxxxxxxx
   */
  contactFlowId?: string;
  /**
   * The contactId that is related to this contact. Linking emails together by using
   * RelatedContactID copies over contact attributes from the related email contact to the new email
   * contact. All updates to user-defined attributes in the new email contact are limited to the
   * individual contact ID. There are no limits to the number of contacts that can be linked by
   * using RelatedContactId.
   */
  relatedContactId?: string;
  /**
   * A custom key-value pair using an attribute map. The attributes are standard Connect Customer
   * attributes, and can be accessed in flows just like any other contact attributes. There can be
   * up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include
   * only alphanumeric, dash, and underscore characters.
   */
  attributes?: Record<string, string>;
  /**
   * A set of system defined key-value pairs stored on individual contact segments using an
   * attribute map. The attributes are standard Connect Customer attributes. They can be accessed in
   * flows. Attribute keys can include only alphanumeric, -, and _. This field can be used to show
   * channel subtype, such as connect:Guide. To set contact expiry, a ValueMap must be specified
   * containing the integer number of minutes the contact will be active for before expiring, with
   * SegmentAttributes like { "connect:ContactExpiry": {"ValueMap" : { "ExpiryDuration": {
   * "ValueInteger":135}}}}.
   */
  segmentAttributes?: Record<string, SegmentAttributeValue>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactEmailRequestSchema: Schema<ContactEmailRequest> = s.object<ContactEmailRequest>(
  {
    instanceId: s.string(),
    fromEmailAddress: emailAddressInfoSchema,
    destinationEmailAddress: s.string(),
    description: s.optional(s.string()),
    references: s.optional(
      s.record(
        s.string(),
        s.lazy(() => referenceSchema),
      ),
    ),
    name: s.optional(s.string()),
    emailMessage: inboundEmailContentSchema,
    additionalRecipients: s.optional(s.lazy(() => inboundAdditionalRecipientsSchema)),
    attachments: s.optional(s.array(s.lazy(() => emailAttachmentSchema))),
    contactFlowId: s.optional(s.string()),
    relatedContactId: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
    segmentAttributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => segmentAttributeValueSchema),
      ),
    ),
    clientToken: s.optional(s.string()),
    _keysMap: {
      instanceId: "InstanceId",
      fromEmailAddress: "FromEmailAddress",
      destinationEmailAddress: "DestinationEmailAddress",
      description: "Description",
      references: "References",
      name: "Name",
      emailMessage: "EmailMessage",
      additionalRecipients: "AdditionalRecipients",
      attachments: "Attachments",
      contactFlowId: "ContactFlowId",
      relatedContactId: "RelatedContactId",
      attributes: "Attributes",
      segmentAttributes: "SegmentAttributes",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
