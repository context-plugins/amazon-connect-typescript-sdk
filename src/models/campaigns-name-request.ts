import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CampaignsNameRequest = {
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignsNameRequestSchema: Schema<CampaignsNameRequest> = s.object<CampaignsNameRequest>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
