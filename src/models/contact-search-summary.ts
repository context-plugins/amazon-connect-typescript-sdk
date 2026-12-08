import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelAmazonConnectServiceContactsApiSchema,
  type ChannelAmazonConnectServiceContactsApi,
} from "./channel-amazon-connect-service-contacts-api.js";
import {
  contactSearchSummaryAgentInfoSchema,
  type ContactSearchSummaryAgentInfo,
} from "./contact-search-summary-agent-info.js";
import {
  contactSearchSummaryAiAgentInfoSchema,
  type ContactSearchSummaryAiAgentInfo,
} from "./contact-search-summary-ai-agent-info.js";
import {
  contactSearchSummaryQueueInfoSchema,
  type ContactSearchSummaryQueueInfo,
} from "./contact-search-summary-queue-info.js";
import {
  contactSearchSummarySegmentAttributeValueSchema,
  type ContactSearchSummarySegmentAttributeValue,
} from "./contact-search-summary-segment-attribute-value.js";
import {
  globalResiliencyMetadataSchema,
  type GlobalResiliencyMetadata,
} from "./global-resiliency-metadata.js";
import { initiationMethodSchema, type InitiationMethod } from "./initiation-method.js";
import { routingCriteriaSchema, type RoutingCriteria } from "./routing-criteria.js";

export type ContactSearchSummary = {
  /** The Amazon Resource Name (ARN) of the contact. */
  arn?: string;
  /** The identifier of the contact summary. */
  id?: string;
  /** If this contact is related to other contacts, this is the ID of the initial contact. */
  initialContactId?: string;
  /** If this contact is not the first contact, this is the ID of the previous contact. */
  previousContactId?: string;
  /** Indicates how the contact was initiated. */
  initiationMethod?: InitiationMethod;
  /** How the contact reached your contact center. */
  channel?: ChannelAmazonConnectServiceContactsApi;
  queueInfo?: ContactSearchSummaryQueueInfo;
  agentInfo?: ContactSearchSummaryAgentInfo;
  /**
   * The date and time this contact was initiated, in UTC time. For INBOUND, this is when the
   * contact arrived. For OUTBOUND, this is when the agent began dialing. For CALLBACK, this is when
   * the callback contact was created. For TRANSFER and QUEUE_TRANSFER, this is when the transfer
   * was initiated. For API, this is when the request arrived. For EXTERNAL_OUTBOUND, this is when
   * the agent started dialing the external participant. For MONITOR, this is when the supervisor
   * started listening to a contact.
   */
  initiationTimestamp?: Date;
  /** The timestamp when the customer endpoint disconnected from Connect Customer. */
  disconnectTimestamp?: Date;
  /** The timestamp, in Unix epoch time format, at which to start running the inbound flow. */
  scheduledTimestamp?: Date;
  /** Set of segment attributes for a contact. */
  segmentAttributes?: Record<string, ContactSearchSummarySegmentAttributeValue>;
  /** Indicates name of the contact. */
  name?: string;
  routingCriteria?: RoutingCriteria;
  /**
   * Tags associated with the contact. This contains both Amazon Web Services generated and
   * user-defined tags.
   */
  tags?: Record<string, string>;
  globalResiliencyMetadata?: GlobalResiliencyMetadata;
  /** Information about the AI agents involved in the contact. */
  aiAgentInfo?: ContactSearchSummaryAiAgentInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSearchSummarySchema: Schema<ContactSearchSummary> = s.object<ContactSearchSummary>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    initialContactId: s.optional(s.string()),
    previousContactId: s.optional(s.string()),
    initiationMethod: s.optional(s.lazy(() => initiationMethodSchema)),
    channel: s.optional(s.lazy(() => channelAmazonConnectServiceContactsApiSchema)),
    queueInfo: s.optional(s.lazy(() => contactSearchSummaryQueueInfoSchema)),
    agentInfo: s.optional(s.lazy(() => contactSearchSummaryAgentInfoSchema)),
    initiationTimestamp: s.optional(s.dateTime()),
    disconnectTimestamp: s.optional(s.dateTime()),
    scheduledTimestamp: s.optional(s.dateTime()),
    segmentAttributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => contactSearchSummarySegmentAttributeValueSchema),
      ),
    ),
    name: s.optional(s.string()),
    routingCriteria: s.optional(s.lazy(() => routingCriteriaSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    globalResiliencyMetadata: s.optional(s.lazy(() => globalResiliencyMetadataSchema)),
    aiAgentInfo: s.optional(s.array(s.lazy(() => contactSearchSummaryAiAgentInfoSchema))),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      initialContactId: "InitialContactId",
      previousContactId: "PreviousContactId",
      initiationMethod: "InitiationMethod",
      channel: "Channel",
      queueInfo: "QueueInfo",
      agentInfo: "AgentInfo",
      initiationTimestamp: "InitiationTimestamp",
      disconnectTimestamp: "DisconnectTimestamp",
      scheduledTimestamp: "ScheduledTimestamp",
      segmentAttributes: "SegmentAttributes",
      name: "Name",
      routingCriteria: "RoutingCriteria",
      tags: "Tags",
      globalResiliencyMetadata: "GlobalResiliencyMetadata",
      aiAgentInfo: "AiAgentInfo",
    },
  },
  { additionalProperties: s.json() },
);
