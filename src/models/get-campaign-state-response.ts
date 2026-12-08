import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCampaignStateResponse = {
  state?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCampaignStateResponseSchema: Schema<GetCampaignStateResponse> =
  s.object<GetCampaignStateResponse>(
    {
      state: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
