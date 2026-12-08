import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  communicationLimitsConfigSchema,
  type CommunicationLimitsConfig,
} from "./communication-limits-config.js";

export type V2CampaignsCommunicationLimitsRequest = {
  communicationLimitsOverride: CommunicationLimitsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsCommunicationLimitsRequestSchema: Schema<V2CampaignsCommunicationLimitsRequest> =
  s.object<V2CampaignsCommunicationLimitsRequest>(
    {
      communicationLimitsOverride: communicationLimitsConfigSchema,
    },
    { additionalProperties: s.json() },
  );
