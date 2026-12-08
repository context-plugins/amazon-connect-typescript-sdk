import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailedCampaignStateResponse = {
  campaignId?: string;
  failureCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedCampaignStateResponseSchema: Schema<FailedCampaignStateResponse> =
  s.object<FailedCampaignStateResponse>(
    {
      campaignId: s.optional(s.string()),
      failureCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
