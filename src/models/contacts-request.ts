import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";
import {
  nullableAdditionalRecipientsSchema,
  type NullableAdditionalRecipients,
} from "./nullable-additional-recipients.js";
import { queueInfoInputSchema, type QueueInfoInput } from "./queue-info-input.js";
import { referenceSchema, type Reference } from "./reference.js";
import { segmentAttributeValueSchema, type SegmentAttributeValue } from "./segment-attribute-value.js";
import { userInfoSchema, type UserInfo } from "./user-info.js";

export type ContactsRequest = {
  /** The name of the contact. */
  name?: string;
  /** The description of the contact. */
  description?: string;
  /** Well-formed data on contact, shown to agents on Contact Control Panel (CCP). */
  references?: Record<string, Reference>;
  /**
   * A set of system defined key-value pairs stored on individual contact segments (unique contact
   * ID) using an attribute map. The attributes are standard Connect Customer attributes. They can
   * be accessed in flows. Attribute keys can include only alphanumeric, -, and _. This field can be
   * used to show channel subtype, such as connect:Guide. Contact Expiry, and user-defined
   * attributes (String - String) that are defined in predefined attributes, can be updated by using
   * the UpdateContact API.
   */
  segmentAttributes?: Record<string, SegmentAttributeValue>;
  queueInfo?: QueueInfoInput;
  userInfo?: UserInfo;
  customerEndpoint?: Endpoint;
  systemEndpoint?: Endpoint;
  additionalRecipients?: NullableAdditionalRecipients;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsRequestSchema: Schema<ContactsRequest> = s.object<ContactsRequest>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    references: s.optional(
      s.record(
        s.string(),
        s.lazy(() => referenceSchema),
      ),
    ),
    segmentAttributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => segmentAttributeValueSchema),
      ),
    ),
    queueInfo: s.optional(s.lazy(() => queueInfoInputSchema)),
    userInfo: s.optional(s.lazy(() => userInfoSchema)),
    customerEndpoint: s.optional(s.lazy(() => endpointSchema)),
    systemEndpoint: s.optional(s.lazy(() => endpointSchema)),
    additionalRecipients: s.optional(s.lazy(() => nullableAdditionalRecipientsSchema)),
    _keysMap: {
      name: "Name",
      description: "Description",
      references: "References",
      segmentAttributes: "SegmentAttributes",
      queueInfo: "QueueInfo",
      userInfo: "UserInfo",
      customerEndpoint: "CustomerEndpoint",
      systemEndpoint: "SystemEndpoint",
      additionalRecipients: "AdditionalRecipients",
    },
  },
  { additionalProperties: s.json() },
);
