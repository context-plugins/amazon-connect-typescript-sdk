import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CampaignSummary = {
  id: string;
  arn: string;
  name: string;
  connectInstanceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignSummarySchema: Schema<CampaignSummary> = s.object<CampaignSummary>(
  {
    id: s.string(),
    arn: s.string(),
    name: s.string(),
    connectInstanceId: s.string(),
  },
  { additionalProperties: s.json() },
);
