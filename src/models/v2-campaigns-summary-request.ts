import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { campaignFiltersSchema, type CampaignFilters } from "./campaign-filters.js";

export type V2CampaignsSummaryRequest = {
  maxResults?: number;
  nextToken?: string;
  filters?: CampaignFilters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsSummaryRequestSchema: Schema<V2CampaignsSummaryRequest> =
  s.object<V2CampaignsSummaryRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.lazy(() => campaignFiltersSchema)),
    },
    { additionalProperties: s.json() },
  );
