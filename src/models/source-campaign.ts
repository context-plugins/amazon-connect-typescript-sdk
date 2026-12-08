import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceCampaign = {
  /** A unique identifier for a campaign. */
  campaignId?: string;
  /** A unique identifier for a each request part of same campaign. */
  outboundRequestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceCampaignSchema: Schema<SourceCampaign> = s.object<SourceCampaign>(
  {
    campaignId: s.optional(s.string()),
    outboundRequestId: s.optional(s.string()),
    _keysMap: {
      campaignId: "CampaignId",
      outboundRequestId: "OutboundRequestId",
    },
  },
  { additionalProperties: s.json() },
);
