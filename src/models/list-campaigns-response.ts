import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { campaignSummarySchema, type CampaignSummary } from "./campaign-summary.js";

export type ListCampaignsResponse = {
  nextToken?: string;
  campaignSummaryList?: CampaignSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCampaignsResponseSchema: Schema<ListCampaignsResponse> = s.object<ListCampaignsResponse>(
  {
    nextToken: s.optional(s.string()),
    campaignSummaryList: s.optional(s.array(s.lazy(() => campaignSummarySchema))),
  },
  { additionalProperties: s.json() },
);
