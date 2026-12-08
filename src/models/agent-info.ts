import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceInfoSchema, type DeviceInfo } from "./device-info.js";
import { hierarchyGroupsSchema, type HierarchyGroups } from "./hierarchy-groups.js";
import { participantCapabilitiesSchema, type ParticipantCapabilities } from "./participant-capabilities.js";
import { stateTransitionSchema, type StateTransition } from "./state-transition.js";
import {
  voiceEnhancementModeAmazonConnectServiceContactsApiSchema,
  type VoiceEnhancementModeAmazonConnectServiceContactsApi,
} from "./voice-enhancement-mode-amazon-connect-service-contacts-api.js";

export type AgentInfo = {
  /** The identifier of the agent who accepted the contact. */
  id?: string;
  /** The timestamp when the contact was accepted by the agent. */
  acceptedByAgentTimestamp?: Date;
  /** The timestamp when the agent finished previewing the contact. */
  previewEndTimestamp?: Date;
  /** The timestamp when the contact was connected to the agent. */
  connectedToAgentTimestamp?: Date;
  /** Agent pause duration for a contact in seconds. */
  agentPauseDurationInSeconds?: number;
  hierarchyGroups?: HierarchyGroups;
  deviceInfo?: DeviceInfo;
  capabilities?: ParticipantCapabilities;
  /**
   * The difference in time, in whole seconds, between AfterContactWorkStartTimestamp and
   * AfterContactWorkEndTimestamp.
   */
  afterContactWorkDuration?: number;
  /**
   * The date and time when the agent started doing After Contact Work for the contact, in UTC time.
   */
  afterContactWorkStartTimestamp?: Date;
  /**
   * The date and time when the agent ended After Contact Work for the contact, in UTC time. In
   * cases when agent finishes doing AfterContactWork for chat contacts and switches their activity
   * status to offline or equivalent without clearing the contact in CCP, discrepancies may be
   * noticed for AfterContactWorkEndTimestamp.
   */
  afterContactWorkEndTimestamp?: Date;
  /** The total hold duration in seconds initiated by the agent. */
  agentInitiatedHoldDuration?: number;
  /** List of StateTransition for a supervisor. */
  stateTransitions?: StateTransition[];
  /**
   * The voice enhancement mode used by the agent as the call is ending. Valid values:
   * VOICE_ISOLATION | NOISE_SUPPRESSION | NONE. A value of null indicates this mode has not yet
   * been set for this user.
   */
  voiceEnhancementMode?: VoiceEnhancementModeAmazonConnectServiceContactsApi;
  /**
   * The Region where the agent was active when they handled the contact. For Amazon Connect Global
   * Resiliency instances enabled for global routing, this indicates the Region in which the agent's
   * session was established at the time of the contact.
   */
  activeRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentInfoSchema: Schema<AgentInfo> = s.object<AgentInfo>(
  {
    id: s.optional(s.string()),
    acceptedByAgentTimestamp: s.optional(s.dateTime()),
    previewEndTimestamp: s.optional(s.dateTime()),
    connectedToAgentTimestamp: s.optional(s.dateTime()),
    agentPauseDurationInSeconds: s.optional(s.int()),
    hierarchyGroups: s.optional(s.lazy(() => hierarchyGroupsSchema)),
    deviceInfo: s.optional(s.lazy(() => deviceInfoSchema)),
    capabilities: s.optional(s.lazy(() => participantCapabilitiesSchema)),
    afterContactWorkDuration: s.optional(s.int()),
    afterContactWorkStartTimestamp: s.optional(s.dateTime()),
    afterContactWorkEndTimestamp: s.optional(s.dateTime()),
    agentInitiatedHoldDuration: s.optional(s.int()),
    stateTransitions: s.optional(s.array(s.lazy(() => stateTransitionSchema))),
    voiceEnhancementMode: s.optional(s.lazy(() => voiceEnhancementModeAmazonConnectServiceContactsApiSchema)),
    activeRegion: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      acceptedByAgentTimestamp: "AcceptedByAgentTimestamp",
      previewEndTimestamp: "PreviewEndTimestamp",
      connectedToAgentTimestamp: "ConnectedToAgentTimestamp",
      agentPauseDurationInSeconds: "AgentPauseDurationInSeconds",
      hierarchyGroups: "HierarchyGroups",
      deviceInfo: "DeviceInfo",
      capabilities: "Capabilities",
      afterContactWorkDuration: "AfterContactWorkDuration",
      afterContactWorkStartTimestamp: "AfterContactWorkStartTimestamp",
      afterContactWorkEndTimestamp: "AfterContactWorkEndTimestamp",
      agentInitiatedHoldDuration: "AgentInitiatedHoldDuration",
      stateTransitions: "StateTransitions",
      voiceEnhancementMode: "VoiceEnhancementMode",
      activeRegion: "ActiveRegion",
    },
  },
  { additionalProperties: s.json() },
);
