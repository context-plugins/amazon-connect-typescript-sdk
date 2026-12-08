import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chatMessageSchema, type ChatMessage } from "./chat-message.js";
import {
  chatStreamingConfigurationSchema,
  type ChatStreamingConfiguration,
} from "./chat-streaming-configuration.js";
import { connectionTypeSchema, type ConnectionType } from "./connection-type.js";
import {
  disconnectOnCustomerExitSchema,
  type DisconnectOnCustomerExit,
} from "./disconnect-on-customer-exit.js";
import {
  participantConfigurationSchema,
  type ParticipantConfiguration,
} from "./participant-configuration.js";
import { participantDetailsSchema, type ParticipantDetails } from "./participant-details.js";
import { persistentChatSchema, type PersistentChat } from "./persistent-chat.js";
import { segmentAttributeValueSchema, type SegmentAttributeValue } from "./segment-attribute-value.js";

export type ContactChatRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The identifier of the flow for initiating the chat. To see the ContactFlowId in the Connect
   * Customer admin website, on the navigation menu go to Routing, Flows. Choose the flow. On the
   * flow page, under the name of the flow, choose Show additional flow information. The
   * ContactFlowId is the last part of the ARN, shown here in bold:
   * arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/846ec553-a005-41c0-8341-xxxxxxxxxxxx
   */
  contactFlowId: string;
  /**
   * A custom key-value pair using an attribute map. The attributes are standard Connect Customer
   * attributes. They can be accessed in flows just like any other contact attributes. There can be
   * up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include
   * only alphanumeric, dash, and underscore characters.
   */
  attributes?: Record<string, string>;
  participantDetails: ParticipantDetails;
  participantConfiguration?: ParticipantConfiguration;
  initialMessage?: ChatMessage;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /**
   * The total duration of the newly started chat session. If not specified, the chat session
   * duration defaults to 25 hour. The minimum configurable time is 60 minutes. The maximum
   * configurable time is 10,080 minutes (7 days).
   */
  chatDurationInMinutes?: number;
  /**
   * The supported chat message content types. Supported types are text/plain, text/markdown,
   * application/json, application/vnd.amazonaws.connect.message.interactive, and
   * application/vnd.amazonaws.connect.message.interactive.response. Content types must always
   * contain text/plain. You can then put any other supported type in the list. For example, all the
   * following lists are valid because they contain text/plain: [text/plain, text/markdown,
   * application/json], [text/markdown, text/plain], [text/plain, application/json,
   * application/vnd.amazonaws.connect.message.interactive.response]. The type applicat
   */
  supportedMessagingContentTypes?: string[];
  persistentChat?: PersistentChat;
  /**
   * The unique identifier for an Connect Customer contact. This identifier is related to the chat
   * starting. You cannot provide data for both RelatedContactId and PersistentChat.
   */
  relatedContactId?: string;
  /**
   * A set of system defined key-value pairs stored on individual contact segments using an
   * attribute map. The attributes are standard Connect Customer attributes. They can be accessed in
   * flows. Attribute keys can include only alphanumeric, -, and _. This field can be used to show
   * channel subtype, such as connect:Guide. The types
   * application/vnd.amazonaws.connect.message.interactive and
   * application/vnd.amazonaws.connect.message.interactive.response must be present in the
   * SupportedMessagingContentTypes field of this API in order to set SegmentAttributes as {
   * "connect:Subtype": {"valueString" : "conn
   */
  segmentAttributes?: Record<string, SegmentAttributeValue>;
  /**
   * The customer's identification number. For example, the CustomerId may be a customer number from
   * your CRM.
   */
  customerId?: string;
  /**
   * A list of participant types to automatically disconnect when the end customer ends the chat
   * session, allowing them to continue through disconnect flows such as surveys or feedback forms.
   */
  disconnectOnCustomerExit?: DisconnectOnCustomerExit[];
  /**
   * The types of connection information to return in the response. This parameter is optional. To
   * receive connection information, specify one or both of the following values:
   * CONNECTION_CREDENTIALS: Returns a connection token. WEBSOCKET: Returns a websocket URL.
   * WEBSOCKET and CONNECTION_CREDENTIALS are the values this operation acts on. No other value
   * returns connection information. Request WEBSOCKET to get a URL the participant connects to
   * directly. You do not need to call CreateParticipantConnection for it. Request
   * CONNECTION_CREDENTIALS on its own and the response returns a connection token but
   */
  connectionTypes?: ConnectionType[];
  chatStreamingConfiguration?: ChatStreamingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactChatRequestSchema: Schema<ContactChatRequest> = s.object<ContactChatRequest>(
  {
    instanceId: s.string(),
    contactFlowId: s.string(),
    attributes: s.optional(s.record(s.string(), s.string())),
    participantDetails: participantDetailsSchema,
    participantConfiguration: s.optional(s.lazy(() => participantConfigurationSchema)),
    initialMessage: s.optional(s.lazy(() => chatMessageSchema)),
    clientToken: s.optional(s.string()),
    chatDurationInMinutes: s.optional(s.int()),
    supportedMessagingContentTypes: s.optional(s.array(s.string())),
    persistentChat: s.optional(s.lazy(() => persistentChatSchema)),
    relatedContactId: s.optional(s.string()),
    segmentAttributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => segmentAttributeValueSchema),
      ),
    ),
    customerId: s.optional(s.string()),
    disconnectOnCustomerExit: s.optional(s.array(s.lazy(() => disconnectOnCustomerExitSchema))),
    connectionTypes: s.optional(s.array(s.lazy(() => connectionTypeSchema))),
    chatStreamingConfiguration: s.optional(s.lazy(() => chatStreamingConfigurationSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      contactFlowId: "ContactFlowId",
      attributes: "Attributes",
      participantDetails: "ParticipantDetails",
      participantConfiguration: "ParticipantConfiguration",
      initialMessage: "InitialMessage",
      clientToken: "ClientToken",
      chatDurationInMinutes: "ChatDurationInMinutes",
      supportedMessagingContentTypes: "SupportedMessagingContentTypes",
      persistentChat: "PersistentChat",
      relatedContactId: "RelatedContactId",
      segmentAttributes: "SegmentAttributes",
      customerId: "CustomerId",
      disconnectOnCustomerExit: "DisconnectOnCustomerExit",
      connectionTypes: "ConnectionTypes",
      chatStreamingConfiguration: "ChatStreamingConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
