import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceIdFilterSchema, type InstanceIdFilter } from "./instance-id-filter.js";

export type CampaignFilters = {
  instanceIdFilter?: InstanceIdFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignFiltersSchema: Schema<CampaignFilters> = s.object<CampaignFilters>(
  {
    instanceIdFilter: s.optional(s.lazy(() => instanceIdFilterSchema)),
  },
  { additionalProperties: s.json() },
);
