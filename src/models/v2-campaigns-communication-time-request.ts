import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { communicationTimeConfigSchema, type CommunicationTimeConfig } from "./communication-time-config.js";

export type V2CampaignsCommunicationTimeRequest = {
  communicationTimeConfig: CommunicationTimeConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsCommunicationTimeRequestSchema: Schema<V2CampaignsCommunicationTimeRequest> =
  s.object<V2CampaignsCommunicationTimeRequest>(
    {
      communicationTimeConfig: communicationTimeConfigSchema,
    },
    { additionalProperties: s.json() },
  );
