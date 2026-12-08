import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entryLimitsConfigSchema, type EntryLimitsConfig } from "./entry-limits-config.js";

export type V2CampaignsEntryLimitsRequest = {
  entryLimitsConfig: EntryLimitsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsEntryLimitsRequestSchema: Schema<V2CampaignsEntryLimitsRequest> =
  s.object<V2CampaignsEntryLimitsRequest>(
    {
      entryLimitsConfig: entryLimitsConfigSchema,
    },
    { additionalProperties: s.json() },
  );
