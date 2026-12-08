import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectCampaignsListTagsForResourceResponse = {
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCampaignsListTagsForResourceResponseSchema: Schema<ConnectCampaignsListTagsForResourceResponse> =
  s.object<ConnectCampaignsListTagsForResourceResponse>(
    {
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
