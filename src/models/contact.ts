import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalEmailRecipientsSchema,
  type AdditionalEmailRecipients,
} from "./additional-email-recipients.js";
import { agentInfoSchema, type AgentInfo } from "./agent-info.js";
import {
  answeringMachineDetectionStatusSchema,
  type AnsweringMachineDetectionStatus,
} from "./answering-machine-detection-status.js";
import { campaignSchema, type Campaign } from "./campaign.js";
import { caseEntrySchema, type CaseEntry } from "./case-entry.js";
import {
  channelAmazonConnectServiceContactsApiSchema,
  type ChannelAmazonConnectServiceContactsApi,
} from "./channel-amazon-connect-service-contacts-api.js";
import { chatMetricsSchema, type ChatMetrics } from "./chat-metrics.js";
import { contactDetailsSchema, type ContactDetails } from "./contact-details.js";
import { contactEvaluationSchema, type ContactEvaluation } from "./contact-evaluation.js";
import { contactLensSchema, type ContactLens } from "./contact-lens.js";
import { customerVoiceActivitySchema, type CustomerVoiceActivity } from "./customer-voice-activity.js";
import { customerSchema, type Customer } from "./customer.js";
import { disconnectDetailsSchema, type DisconnectDetails } from "./disconnect-details.js";
import { endpointInfoSchema, type EndpointInfo } from "./endpoint-info.js";
import {
  globalResiliencyMetadataSchema,
  type GlobalResiliencyMetadata,
} from "./global-resiliency-metadata.js";
import { initiationMethodSchema, type InitiationMethod } from "./initiation-method.js";
import { nextContactEntrySchema, type NextContactEntry } from "./next-contact-entry.js";
import { outboundStrategySchema, type OutboundStrategy } from "./outbound-strategy.js";
import { qualityMetricsSchema, type QualityMetrics } from "./quality-metrics.js";
import { queueInfoSchema, type QueueInfo } from "./queue-info.js";
import { recordingInfoSchema, type RecordingInfo } from "./recording-info.js";
import { routingCriteriaSchema, type RoutingCriteria } from "./routing-criteria.js";
import { segmentAttributeValueSchema, type SegmentAttributeValue } from "./segment-attribute-value.js";
import { taskTemplateInfoV2Schema, type TaskTemplateInfoV2 } from "./task-template-info-v2.js";
import { wisdomInfoSchema, type WisdomInfo } from "./wisdom-info.js";

export type Contact = {
  /** The Amazon Resource Name (ARN) for the contact. */
  arn?: string;
  /** The identifier for the contact. */
  id?: string;
  /** If this contact is related to other contacts, this is the ID of the initial contact. */
  initialContactId?: string;
  /** If this contact is not the first contact, this is the ID of the previous contact. */
  previousContactId?: string;
  /**
   * This is the root contactId which is used as a unique identifier for all subsequent contacts in
   * a contact tree.
   */
  contactAssociationId?: string;
  /** Indicates how the contact was initiated. */
  initiationMethod?: InitiationMethod;
  /** The name of the contact. */
  name?: string;
  /** The description of the contact. */
  description?: string;
  /** How the contact reached your contact center. */
  channel?: ChannelAmazonConnectServiceContactsApi;
  queueInfo?: QueueInfo;
  agentInfo?: AgentInfo;
  /**
   * The date and time this contact was initiated, in UTC time. For INBOUND, this is when the
   * contact arrived. For OUTBOUND, this is when the agent began dialing. For CALLBACK, this is when
   * the callback contact was created. For TRANSFER and QUEUE_TRANSFER, this is when the transfer
   * was initiated. For API, this is when the request arrived. For EXTERNAL_OUTBOUND, this is when
   * the agent started dialing the external participant. For MONITOR, this is when the supervisor
   * started listening to a contact.
   */
  initiationTimestamp?: Date;
  /**
   * The date and time that the customer endpoint disconnected from the current contact, in UTC
   * time. In transfer scenarios, the DisconnectTimestamp of the previous contact indicates the date
   * and time when that contact ended.
   */
  disconnectTimestamp?: Date;
  /** The timestamp when contact was last updated. */
  lastUpdateTimestamp?: Date;
  /** The timestamp when the contact was last paused. */
  lastPausedTimestamp?: Date;
  /** The timestamp when the contact was last resumed. */
  lastResumedTimestamp?: Date;
  /** The timestamp when ringing started for a campaign call. */
  ringStartTimestamp?: Date;
  /** Total pause count for a contact. */
  totalPauseCount?: number;
  /** Total pause duration for a contact in seconds. */
  totalPauseDurationInSeconds?: number;
  /** The timestamp, in Unix epoch time format, at which to start running the inbound flow. */
  scheduledTimestamp?: Date;
  /** The contactId that is related to this contact. */
  relatedContactId?: string;
  wisdomInfo?: WisdomInfo;
  /**
   * The customer's identification number. For example, the CustomerId may be a customer number from
   * your CRM. You can create a Lambda function to pull the unique customer ID of the caller from
   * your CRM system. If you enable Connect Customer Voice ID capability, this attribute is
   * populated with the CustomerSpeakerId of the caller.
   */
  customerId?: string;
  customerEndpoint?: EndpointInfo;
  systemEndpoint?: EndpointInfo;
  /**
   * An integer that represents the queue time adjust to be applied to the contact, in seconds
   * (longer / larger queue time are routed preferentially). Cannot be specified if the
   * QueuePriority is specified. Must be statically defined and a valid integer value.
   */
  queueTimeAdjustmentSeconds?: number;
  /**
   * An integer that represents the queue priority to be applied to the contact (lower priorities
   * are routed preferentially). Cannot be specified if the QueueTimeAdjustmentSeconds is specified.
   * Must be statically defined, must be larger than zero, and a valid integer value. Default Value
   * is 5.
   */
  queuePriority?: number;
  /**
   * Tags associated with the contact. This contains both Amazon Web Services generated and
   * user-defined tags.
   */
  tags?: Record<string, string>;
  /** The timestamp when customer endpoint connected to Connect Customer. */
  connectedToSystemTimestamp?: Date;
  routingCriteria?: RoutingCriteria;
  customer?: Customer;
  campaign?: Campaign;
  /**
   * Indicates how an outbound campaign call is actually disposed if the contact is connected to
   * Connect Customer.
   */
  answeringMachineDetectionStatus?: AnsweringMachineDetectionStatus;
  customerVoiceActivity?: CustomerVoiceActivity;
  qualityMetrics?: QualityMetrics;
  chatMetrics?: ChatMetrics;
  disconnectDetails?: DisconnectDetails;
  additionalEmailRecipients?: AdditionalEmailRecipients;
  /**
   * A set of system defined key-value pairs stored on individual contact segments using an
   * attribute map. The attributes are standard Connect Customer attributes and can be accessed in
   * flows. Attribute keys can include only alphanumeric, -, and _ characters. This field can be
   * used to show channel subtype. For example, connect:Guide or connect:SMS.
   */
  segmentAttributes?: Record<string, SegmentAttributeValue>;
  /** If recording was enabled, this is information about the recordings. */
  recordings?: RecordingInfo[];
  /**
   * The disconnect reason for the contact. For a list and description of all the possible
   * disconnect reasons by channel, see DisconnectReason under ContactTraceRecord in the Connect
   * Customer Administrator Guide.
   */
  disconnectReason?: string;
  /**
   * Information about the contact evaluations where the key is the FormId, which is a unique
   * identifier for the form.
   */
  contactEvaluations?: Record<string, ContactEvaluation>;
  taskTemplateInfo?: TaskTemplateInfoV2;
  /**
   * A list of cases associated with the contact. This field is populated when one or more cases
   * have been linked to the contact.
   */
  cases?: CaseEntry[];
  contactDetails?: ContactDetails;
  outboundStrategy?: OutboundStrategy;
  /** The attributes of the contact. */
  attributes?: Record<string, string>;
  /** List of next contact entries for the contact. */
  nextContacts?: NextContactEntry[];
  globalResiliencyMetadata?: GlobalResiliencyMetadata;
  contactLens?: ContactLens;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSchema: Schema<Contact> = s.object<Contact>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    initialContactId: s.optional(s.string()),
    previousContactId: s.optional(s.string()),
    contactAssociationId: s.optional(s.string()),
    initiationMethod: s.optional(s.lazy(() => initiationMethodSchema)),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    channel: s.optional(s.lazy(() => channelAmazonConnectServiceContactsApiSchema)),
    queueInfo: s.optional(s.lazy(() => queueInfoSchema)),
    agentInfo: s.optional(s.lazy(() => agentInfoSchema)),
    initiationTimestamp: s.optional(s.dateTime()),
    disconnectTimestamp: s.optional(s.dateTime()),
    lastUpdateTimestamp: s.optional(s.dateTime()),
    lastPausedTimestamp: s.optional(s.dateTime()),
    lastResumedTimestamp: s.optional(s.dateTime()),
    ringStartTimestamp: s.optional(s.dateTime()),
    totalPauseCount: s.optional(s.int()),
    totalPauseDurationInSeconds: s.optional(s.int()),
    scheduledTimestamp: s.optional(s.dateTime()),
    relatedContactId: s.optional(s.string()),
    wisdomInfo: s.optional(s.lazy(() => wisdomInfoSchema)),
    customerId: s.optional(s.string()),
    customerEndpoint: s.optional(s.lazy(() => endpointInfoSchema)),
    systemEndpoint: s.optional(s.lazy(() => endpointInfoSchema)),
    queueTimeAdjustmentSeconds: s.optional(s.int()),
    queuePriority: s.optional(s.int()),
    tags: s.optional(s.record(s.string(), s.string())),
    connectedToSystemTimestamp: s.optional(s.dateTime()),
    routingCriteria: s.optional(s.lazy(() => routingCriteriaSchema)),
    customer: s.optional(s.lazy(() => customerSchema)),
    campaign: s.optional(s.lazy(() => campaignSchema)),
    answeringMachineDetectionStatus: s.optional(s.lazy(() => answeringMachineDetectionStatusSchema)),
    customerVoiceActivity: s.optional(s.lazy(() => customerVoiceActivitySchema)),
    qualityMetrics: s.optional(s.lazy(() => qualityMetricsSchema)),
    chatMetrics: s.optional(s.lazy(() => chatMetricsSchema)),
    disconnectDetails: s.optional(s.lazy(() => disconnectDetailsSchema)),
    additionalEmailRecipients: s.optional(s.lazy(() => additionalEmailRecipientsSchema)),
    segmentAttributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => segmentAttributeValueSchema),
      ),
    ),
    recordings: s.optional(s.array(s.lazy(() => recordingInfoSchema))),
    disconnectReason: s.optional(s.string()),
    contactEvaluations: s.optional(
      s.record(
        s.string(),
        s.lazy(() => contactEvaluationSchema),
      ),
    ),
    taskTemplateInfo: s.optional(s.lazy(() => taskTemplateInfoV2Schema)),
    cases: s.optional(s.array(s.lazy(() => caseEntrySchema))),
    contactDetails: s.optional(s.lazy(() => contactDetailsSchema)),
    outboundStrategy: s.optional(s.lazy(() => outboundStrategySchema)),
    attributes: s.optional(s.record(s.string(), s.string())),
    nextContacts: s.optional(s.array(s.lazy(() => nextContactEntrySchema))),
    globalResiliencyMetadata: s.optional(s.lazy(() => globalResiliencyMetadataSchema)),
    contactLens: s.optional(s.lazy(() => contactLensSchema)),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      initialContactId: "InitialContactId",
      previousContactId: "PreviousContactId",
      contactAssociationId: "ContactAssociationId",
      initiationMethod: "InitiationMethod",
      name: "Name",
      description: "Description",
      channel: "Channel",
      queueInfo: "QueueInfo",
      agentInfo: "AgentInfo",
      initiationTimestamp: "InitiationTimestamp",
      disconnectTimestamp: "DisconnectTimestamp",
      lastUpdateTimestamp: "LastUpdateTimestamp",
      lastPausedTimestamp: "LastPausedTimestamp",
      lastResumedTimestamp: "LastResumedTimestamp",
      ringStartTimestamp: "RingStartTimestamp",
      totalPauseCount: "TotalPauseCount",
      totalPauseDurationInSeconds: "TotalPauseDurationInSeconds",
      scheduledTimestamp: "ScheduledTimestamp",
      relatedContactId: "RelatedContactId",
      wisdomInfo: "WisdomInfo",
      customerId: "CustomerId",
      customerEndpoint: "CustomerEndpoint",
      systemEndpoint: "SystemEndpoint",
      queueTimeAdjustmentSeconds: "QueueTimeAdjustmentSeconds",
      queuePriority: "QueuePriority",
      tags: "Tags",
      connectedToSystemTimestamp: "ConnectedToSystemTimestamp",
      routingCriteria: "RoutingCriteria",
      customer: "Customer",
      campaign: "Campaign",
      answeringMachineDetectionStatus: "AnsweringMachineDetectionStatus",
      customerVoiceActivity: "CustomerVoiceActivity",
      qualityMetrics: "QualityMetrics",
      chatMetrics: "ChatMetrics",
      disconnectDetails: "DisconnectDetails",
      additionalEmailRecipients: "AdditionalEmailRecipients",
      segmentAttributes: "SegmentAttributes",
      recordings: "Recordings",
      disconnectReason: "DisconnectReason",
      contactEvaluations: "ContactEvaluations",
      taskTemplateInfo: "TaskTemplateInfo",
      cases: "Cases",
      contactDetails: "ContactDetails",
      outboundStrategy: "OutboundStrategy",
      attributes: "Attributes",
      nextContacts: "NextContacts",
      globalResiliencyMetadata: "GlobalResiliencyMetadata",
      contactLens: "ContactLens",
    },
  },
  { additionalProperties: s.json() },
);
