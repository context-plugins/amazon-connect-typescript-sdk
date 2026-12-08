import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chatMessageSchema, type ChatMessage } from "./chat-message.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";
import { participantDetailsSchema, type ParticipantDetails } from "./participant-details.js";
import { segmentAttributeValueSchema, type SegmentAttributeValue } from "./segment-attribute-value.js";
import { templatedMessageConfigSchema, type TemplatedMessageConfig } from "./templated-message-config.js";

export type ContactOutboundChatRequest = {
  sourceEndpoint: Endpoint;
  destinationEndpoint: Endpoint;
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * A set of system defined key-value pairs stored on individual contact segments using an
   * attribute map. The attributes are standard Connect Customer attributes. They can be accessed in
   * flows. Attribute keys can include only alphanumeric, -, and _. This field can be used to show
   * channel subtype, such as connect:SMS and connect:WhatsApp.
   */
  segmentAttributes: Record<string, SegmentAttributeValue>;
  /**
   * A custom key-value pair using an attribute map. The attributes are standard Connect Customer
   * attributes, and can be accessed in flows just like any other contact attributes.
   */
  attributes?: Record<string, string>;
  /**
   * The identifier of the flow for the call. To see the ContactFlowId in the Connect Customer
   * console user interface, on the navigation menu go to Routing, Contact Flows. Choose the flow.
   * On the flow page, under the name of the flow, choose Show additional flow information. The
   * ContactFlowId is the last part of the ARN, shown here in bold:
   * arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/123ec456-a007-89c0-1234-xxxxxxxxxxxx
   */
  contactFlowId: string;
  /**
   * The total duration of the newly started chat session. If not specified, the chat session
   * duration defaults to 25 hour. The minimum configurable time is 60 minutes. The maximum
   * configurable time is 10,080 minutes (7 days).
   */
  chatDurationInMinutes?: number;
  participantDetails?: ParticipantDetails;
  initialSystemMessage?: ChatMessage;
  initialTemplatedSystemMessage?: TemplatedMessageConfig;
  /**
   * The unique identifier for an Connect Customer contact. This identifier is related to the
   * contact starting.
   */
  relatedContactId?: string;
  /**
   * The supported chat message content types. Supported types are: text/plain text/markdown
   * application/json, application/vnd.amazonaws.connect.message.interactive
   * application/vnd.amazonaws.connect.message.interactive.response Content types must always
   * contain text/plain. You can then put any other supported type in the list. For example, all the
   * following lists are valid because they contain text/plain: [text/plain, text/markdown,
   * application/json] [text/markdown, text/plain] [text/plain, application/json,
   * application/vnd.amazonaws.connect.message.interactive.response]
   */
  supportedMessagingContentTypes?: string[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs. The token is valid for 7 days after
   * creation. If a contact is already started, the contact ID is returned.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactOutboundChatRequestSchema: Schema<ContactOutboundChatRequest> =
  s.object<ContactOutboundChatRequest>(
    {
      sourceEndpoint: endpointSchema,
      destinationEndpoint: endpointSchema,
      instanceId: s.string(),
      segmentAttributes: s.record(
        s.string(),
        s.lazy(() => segmentAttributeValueSchema),
      ),
      attributes: s.optional(s.record(s.string(), s.string())),
      contactFlowId: s.string(),
      chatDurationInMinutes: s.optional(s.int()),
      participantDetails: s.optional(s.lazy(() => participantDetailsSchema)),
      initialSystemMessage: s.optional(s.lazy(() => chatMessageSchema)),
      initialTemplatedSystemMessage: s.optional(s.lazy(() => templatedMessageConfigSchema)),
      relatedContactId: s.optional(s.string()),
      supportedMessagingContentTypes: s.optional(s.array(s.string())),
      clientToken: s.optional(s.string()),
      _keysMap: {
        sourceEndpoint: "SourceEndpoint",
        destinationEndpoint: "DestinationEndpoint",
        instanceId: "InstanceId",
        segmentAttributes: "SegmentAttributes",
        attributes: "Attributes",
        contactFlowId: "ContactFlowId",
        chatDurationInMinutes: "ChatDurationInMinutes",
        participantDetails: "ParticipantDetails",
        initialSystemMessage: "InitialSystemMessage",
        initialTemplatedSystemMessage: "InitialTemplatedSystemMessage",
        relatedContactId: "RelatedContactId",
        supportedMessagingContentTypes: "SupportedMessagingContentTypes",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
