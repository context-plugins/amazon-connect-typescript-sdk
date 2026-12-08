import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCampaignResponse = {
  id?: string;
  arn?: string;
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCampaignResponseSchema: Schema<CreateCampaignResponse> = s.object<CreateCampaignResponse>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
