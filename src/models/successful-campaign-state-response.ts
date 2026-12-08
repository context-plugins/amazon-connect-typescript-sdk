import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuccessfulCampaignStateResponse = {
  campaignId?: string;
  state?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successfulCampaignStateResponseSchema: Schema<SuccessfulCampaignStateResponse> =
  s.object<SuccessfulCampaignStateResponse>(
    {
      campaignId: s.optional(s.string()),
      state: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
