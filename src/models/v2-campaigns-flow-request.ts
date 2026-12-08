import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2CampaignsFlowRequest = {
  connectCampaignFlowArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsFlowRequestSchema: Schema<V2CampaignsFlowRequest> = s.object<V2CampaignsFlowRequest>(
  {
    connectCampaignFlowArn: s.string(),
  },
  { additionalProperties: s.json() },
);
