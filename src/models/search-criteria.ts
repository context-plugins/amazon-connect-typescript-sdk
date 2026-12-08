import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentHierarchyGroupsSchema, type AgentHierarchyGroups } from "./agent-hierarchy-groups.js";
import { aiAgentsCriteriaSchema, type AiAgentsCriteria } from "./ai-agents-criteria.js";
import { channelSearchCriteriaSchema, type ChannelSearchCriteria } from "./channel-search-criteria.js";
import { contactAnalysisSchema, type ContactAnalysis } from "./contact-analysis.js";
import { controlPlaneTagFilterSchema, type ControlPlaneTagFilter } from "./control-plane-tag-filter.js";
import {
  initiationMethodSearchCriteriaSchema,
  type InitiationMethodSearchCriteria,
} from "./initiation-method-search-criteria.js";
import { nameCriteriaSchema, type NameCriteria } from "./name-criteria.js";
import {
  searchContactsAdditionalTimeRangeSchema,
  type SearchContactsAdditionalTimeRange,
} from "./search-contacts-additional-time-range.js";
import {
  searchableContactAttributesSchema,
  type SearchableContactAttributes,
} from "./searchable-contact-attributes.js";
import {
  searchableRoutingCriteriaSchema,
  type SearchableRoutingCriteria,
} from "./searchable-routing-criteria.js";
import {
  searchableSegmentAttributesSchema,
  type SearchableSegmentAttributes,
} from "./searchable-segment-attributes.js";

export type SearchCriteria = {
  name?: NameCriteria;
  /** The identifiers of agents who handled the contacts. */
  agentIds?: string[];
  agentHierarchyGroups?: AgentHierarchyGroups;
  /** The list of channels associated with contacts. */
  channels?: ChannelSearchCriteria[];
  contactAnalysis?: ContactAnalysis;
  /** The list of initiation methods associated with contacts. */
  initiationMethods?: InitiationMethodSearchCriteria[];
  /** The list of queue IDs associated with contacts. */
  queueIds?: string[];
  routingCriteria?: SearchableRoutingCriteria;
  additionalTimeRange?: SearchContactsAdditionalTimeRange;
  searchableContactAttributes?: SearchableContactAttributes;
  searchableSegmentAttributes?: SearchableSegmentAttributes;
  /** The list of active regions for contacts in ACGR instances. */
  activeRegions?: string[];
  contactTags?: ControlPlaneTagFilter;
  aiAgents?: AiAgentsCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchCriteriaSchema: Schema<SearchCriteria> = s.object<SearchCriteria>(
  {
    name: s.optional(s.lazy(() => nameCriteriaSchema)),
    agentIds: s.optional(s.array(s.string())),
    agentHierarchyGroups: s.optional(s.lazy(() => agentHierarchyGroupsSchema)),
    channels: s.optional(s.array(s.lazy(() => channelSearchCriteriaSchema))),
    contactAnalysis: s.optional(s.lazy(() => contactAnalysisSchema)),
    initiationMethods: s.optional(s.array(s.lazy(() => initiationMethodSearchCriteriaSchema))),
    queueIds: s.optional(s.array(s.string())),
    routingCriteria: s.optional(s.lazy(() => searchableRoutingCriteriaSchema)),
    additionalTimeRange: s.optional(s.lazy(() => searchContactsAdditionalTimeRangeSchema)),
    searchableContactAttributes: s.optional(s.lazy(() => searchableContactAttributesSchema)),
    searchableSegmentAttributes: s.optional(s.lazy(() => searchableSegmentAttributesSchema)),
    activeRegions: s.optional(s.array(s.string())),
    contactTags: s.optional(s.lazy(() => controlPlaneTagFilterSchema)),
    aiAgents: s.optional(s.lazy(() => aiAgentsCriteriaSchema)),
    _keysMap: {
      name: "Name",
      agentIds: "AgentIds",
      agentHierarchyGroups: "AgentHierarchyGroups",
      channels: "Channels",
      contactAnalysis: "ContactAnalysis",
      initiationMethods: "InitiationMethods",
      queueIds: "QueueIds",
      routingCriteria: "RoutingCriteria",
      additionalTimeRange: "AdditionalTimeRange",
      searchableContactAttributes: "SearchableContactAttributes",
      searchableSegmentAttributes: "SearchableSegmentAttributes",
      activeRegions: "ActiveRegions",
      contactTags: "ContactTags",
      aiAgents: "AiAgents",
    },
  },
  { additionalProperties: s.json() },
);
