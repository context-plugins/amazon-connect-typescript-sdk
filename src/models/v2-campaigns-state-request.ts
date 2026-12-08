import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2CampaignsStateRequest = {
  campaignIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsStateRequestSchema: Schema<V2CampaignsStateRequest> =
  s.object<V2CampaignsStateRequest>(
    {
      campaignIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
