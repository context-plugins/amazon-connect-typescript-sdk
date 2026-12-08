import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Campaign = {
  /** A unique identifier for a campaign. */
  campaignId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignSchema: Schema<Campaign> = s.object<Campaign>(
  {
    campaignId: s.optional(s.string()),
    _keysMap: {
      campaignId: "CampaignId",
    },
  },
  { additionalProperties: s.json() },
);
