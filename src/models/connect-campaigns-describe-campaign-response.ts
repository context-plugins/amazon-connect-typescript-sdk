import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectCampaignsCampaignSchema,
  type ConnectCampaignsCampaign,
} from "./connect-campaigns-campaign.js";

export type ConnectCampaignsDescribeCampaignResponse = {
  campaign?: ConnectCampaignsCampaign;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCampaignsDescribeCampaignResponseSchema: Schema<ConnectCampaignsDescribeCampaignResponse> =
  s.object<ConnectCampaignsDescribeCampaignResponse>(
    {
      campaign: s.optional(s.lazy(() => connectCampaignsCampaignSchema)),
    },
    { additionalProperties: s.json() },
  );
