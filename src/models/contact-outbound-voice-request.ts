import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  answerMachineDetectionConfigSchema,
  type AnswerMachineDetectionConfig,
} from "./answer-machine-detection-config.js";
import { outboundStrategySchema, type OutboundStrategy } from "./outbound-strategy.js";
import { referenceSchema, type Reference } from "./reference.js";
import { trafficTypeSchema, type TrafficType } from "./traffic-type.js";

export type ContactOutboundVoiceRequest = {
  /** The name of a voice contact that is shown to an agent in the Contact Control Panel (CCP). */
  name?: string;
  /**
   * A description of the voice contact that appears in the agent's snapshot in the CCP logs. For
   * more information about CCP logs, see Download and review CCP logs in the Connect Customer
   * Administrator Guide.
   */
  description?: string;
  /**
   * A formatted URL that is shown to an agent in the Contact Control Panel (CCP). Contacts can have
   * the following reference types at the time of creation: URL | NUMBER | STRING | DATE | EMAIL.
   * ATTACHMENT is not a supported reference type during voice contact creation.
   */
  references?: Record<string, Reference>;
  /**
   * The contactId that is related to this contact. Linking voice, task, or chat by using
   * RelatedContactID copies over contact attributes from the related contact to the new contact.
   * All updates to user-defined attributes in the new contact are limited to the individual contact
   * ID. There are no limits to the number of contacts that can be linked by using RelatedContactId.
   */
  relatedContactId?: string;
  /** The phone number of the customer, in E.164 format. */
  destinationPhoneNumber: string;
  /**
   * The identifier of the flow for the outbound call. To see the ContactFlowId in the Connect
   * Customer admin website, on the navigation menu go to Routing, Contact Flows. Choose the flow.
   * On the flow page, under the name of the flow, choose Show additional flow information. The
   * ContactFlowId is the last part of the ARN, shown here in bold:
   * arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/846ec553-a005-41c0-8341-xxxxxxxxxxxx
   */
  contactFlowId: string;
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs. The token is valid for 7 days after
   * creation. If a contact is already started, the contact ID is returned.
   */
  clientToken?: string;
  /**
   * The phone number associated with the Connect Customer instance, in E.164 format. If you do not
   * specify a source phone number, you must specify a queue.
   */
  sourcePhoneNumber?: string;
  /**
   * The queue for the call. If you specify a queue, the phone displayed for caller ID is the phone
   * number specified in the queue. If you do not specify a queue, the queue defined in the flow is
   * used. If you do not specify a queue, you must specify a source phone number.
   */
  queueId?: string;
  /**
   * A custom key-value pair using an attribute map. The attributes are standard Connect Customer
   * attributes, and can be accessed in flows just like any other contact attributes. There can be
   * up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include
   * only alphanumeric, dash, and underscore characters.
   */
  attributes?: Record<string, string>;
  answerMachineDetectionConfig?: AnswerMachineDetectionConfig;
  /** The campaign identifier of the outbound communication. */
  campaignId?: string;
  /**
   * Denotes the class of traffic. Calls with different traffic types are handled differently by
   * Connect Customer. The default value is GENERAL. Use CAMPAIGN if EnableAnswerMachineDetection is
   * set to true. For all other cases, use GENERAL.
   */
  trafficType?: TrafficType;
  outboundStrategy?: OutboundStrategy;
  /**
   * The maximum time the outbound call will wait for the destination to answer the call, in seconds
   */
  ringTimeoutInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactOutboundVoiceRequestSchema: Schema<ContactOutboundVoiceRequest> =
  s.object<ContactOutboundVoiceRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      references: s.optional(
        s.record(
          s.string(),
          s.lazy(() => referenceSchema),
        ),
      ),
      relatedContactId: s.optional(s.string()),
      destinationPhoneNumber: s.string(),
      contactFlowId: s.string(),
      instanceId: s.string(),
      clientToken: s.optional(s.string()),
      sourcePhoneNumber: s.optional(s.string()),
      queueId: s.optional(s.string()),
      attributes: s.optional(s.record(s.string(), s.string())),
      answerMachineDetectionConfig: s.optional(s.lazy(() => answerMachineDetectionConfigSchema)),
      campaignId: s.optional(s.string()),
      trafficType: s.optional(s.lazy(() => trafficTypeSchema)),
      outboundStrategy: s.optional(s.lazy(() => outboundStrategySchema)),
      ringTimeoutInSeconds: s.optional(s.int()),
      _keysMap: {
        name: "Name",
        description: "Description",
        references: "References",
        relatedContactId: "RelatedContactId",
        destinationPhoneNumber: "DestinationPhoneNumber",
        contactFlowId: "ContactFlowId",
        instanceId: "InstanceId",
        clientToken: "ClientToken",
        sourcePhoneNumber: "SourcePhoneNumber",
        queueId: "QueueId",
        attributes: "Attributes",
        answerMachineDetectionConfig: "AnswerMachineDetectionConfig",
        campaignId: "CampaignId",
        trafficType: "TrafficType",
        outboundStrategy: "OutboundStrategy",
        ringTimeoutInSeconds: "RingTimeoutInSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
