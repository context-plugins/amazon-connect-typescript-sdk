import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2CampaignsNameRequest = {
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsNameRequestSchema: Schema<V2CampaignsNameRequest> = s.object<V2CampaignsNameRequest>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
