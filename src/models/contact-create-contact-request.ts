import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelContactCreateContactRequestSchema,
  type ChannelContactCreateContactRequest,
} from "./channel-contact-create-contact-request.js";
import { initiateAsSchema, type InitiateAs } from "./initiate-as.js";
import {
  initiationMethodContactCreateContactRequestSchema,
  type InitiationMethodContactCreateContactRequest,
} from "./initiation-method-contact-create-contact-request.js";
import { referenceSchema, type Reference } from "./reference.js";
import { segmentAttributeValueSchema, type SegmentAttributeValue } from "./segment-attribute-value.js";
import { userInfoSchema, type UserInfo } from "./user-info.js";

export type ContactCreateContactRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** The identifier of the contact in this instance of Connect Customer. */
  relatedContactId?: string;
  /**
   * A custom key-value pair using an attribute map. The attributes are standard Connect Customer
   * attributes, and can be accessed in flows just like any other contact attributes. There can be
   * up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include
   * only alphanumeric, dash, and underscore characters.
   */
  attributes?: Record<string, string>;
  /**
   * A formatted URL that is shown to an agent in the Contact Control Panel (CCP). Tasks can have
   * the following reference types at the time of creation: URL | NUMBER | STRING | DATE | EMAIL |
   * ATTACHMENT.
   */
  references?: Record<string, Reference>;
  /**
   * The channel for the contact. The CHAT channel is not supported. The following information is
   * incorrect. We're working to correct it.
   */
  channel: ChannelContactCreateContactRequest;
  /**
   * Indicates how the contact was initiated. CreateContact only supports the following initiation
   * methods. Valid values by channel are: For VOICE: TRANSFER and the subtype connect:ExternalAudio
   * For EMAIL: OUTBOUND | AGENT_REPLY | FLOW For TASK: API The other channels listed below are
   * incorrect. We're working to correct this information.
   */
  initiationMethod: InitiationMethodContactCreateContactRequest;
  /** Number of minutes the contact will be active for before expiring */
  expiryDurationInMinutes?: number;
  userInfo?: UserInfo;
  /**
   * Initial state of the contact when it's created. Only TASK channel contacts can be initiated
   * with COMPLETED state.
   */
  initiateAs?: InitiateAs;
  /** The name of a the contact. */
  name?: string;
  /** A description of the contact. */
  description?: string;
  /**
   * A set of system defined key-value pairs stored on individual contact segments (unique contact
   * ID) using an attribute map. The attributes are standard Connect Customer attributes. They can
   * be accessed in flows. Attribute keys can include only alphanumeric, -, and _. This field can be
   * used to set Segment Contact Expiry as a duration in minutes. To set contact expiry, a ValueMap
   * must be specified containing the integer number of minutes the contact will be active for
   * before expiring, with SegmentAttributes like { "connect:ContactExpiry": {"ValueMap" : {
   * "ExpiryDuration": { "ValueInteger": 135}}}}
   */
  segmentAttributes?: Record<string, SegmentAttributeValue>;
  /**
   * The ID of the previous contact when creating a transfer contact. This value can be provided
   * only for external audio contacts. For more information, see Integrate Connect Customer Contact
   * Lens with external voice systems in the Connect Customer Administrator Guide.
   */
  previousContactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactCreateContactRequestSchema: Schema<ContactCreateContactRequest> =
  s.object<ContactCreateContactRequest>(
    {
      instanceId: s.string(),
      clientToken: s.optional(s.string()),
      relatedContactId: s.optional(s.string()),
      attributes: s.optional(s.record(s.string(), s.string())),
      references: s.optional(
        s.record(
          s.string(),
          s.lazy(() => referenceSchema),
        ),
      ),
      channel: channelContactCreateContactRequestSchema,
      initiationMethod: initiationMethodContactCreateContactRequestSchema,
      expiryDurationInMinutes: s.optional(s.int()),
      userInfo: s.optional(s.lazy(() => userInfoSchema)),
      initiateAs: s.optional(s.lazy(() => initiateAsSchema)),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      segmentAttributes: s.optional(
        s.record(
          s.string(),
          s.lazy(() => segmentAttributeValueSchema),
        ),
      ),
      previousContactId: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        clientToken: "ClientToken",
        relatedContactId: "RelatedContactId",
        attributes: "Attributes",
        references: "References",
        channel: "Channel",
        initiationMethod: "InitiationMethod",
        expiryDurationInMinutes: "ExpiryDurationInMinutes",
        userInfo: "UserInfo",
        initiateAs: "InitiateAs",
        name: "Name",
        description: "Description",
        segmentAttributes: "SegmentAttributes",
        previousContactId: "PreviousContactId",
      },
    },
    { additionalProperties: s.json() },
  );
