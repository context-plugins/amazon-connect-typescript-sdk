import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSubtypeConfigSchema, type ChannelSubtypeConfig } from "./channel-subtype-config.js";
import {
  communicationLimitsConfigSchema,
  type CommunicationLimitsConfig,
} from "./communication-limits-config.js";
import { communicationTimeConfigSchema, type CommunicationTimeConfig } from "./communication-time-config.js";
import { entryLimitsConfigSchema, type EntryLimitsConfig } from "./entry-limits-config.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import { sourceSchema, type Source } from "./source.js";

export type V2CampaignsRequest = {
  name: string;
  connectInstanceId: string;
  channelSubtypeConfig?: ChannelSubtypeConfig;
  type?: string;
  /** Exactly one member is set. */
  source?: Source;
  connectCampaignFlowArn?: string;
  schedule?: Schedule;
  entryLimitsConfig?: EntryLimitsConfig;
  communicationTimeConfig?: CommunicationTimeConfig;
  communicationLimitsOverride?: CommunicationLimitsConfig;
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsRequestSchema: Schema<V2CampaignsRequest> = s.object<V2CampaignsRequest>(
  {
    name: s.string(),
    connectInstanceId: s.string(),
    channelSubtypeConfig: s.optional(s.lazy(() => channelSubtypeConfigSchema)),
    type: s.optional(s.string()),
    source: s.optional(s.lazy(() => sourceSchema)),
    connectCampaignFlowArn: s.optional(s.string()),
    schedule: s.optional(s.lazy(() => scheduleSchema)),
    entryLimitsConfig: s.optional(s.lazy(() => entryLimitsConfigSchema)),
    communicationTimeConfig: s.optional(s.lazy(() => communicationTimeConfigSchema)),
    communicationLimitsOverride: s.optional(s.lazy(() => communicationLimitsConfigSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
