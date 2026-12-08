import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceCampaignSchema, type SourceCampaign } from "./source-campaign.js";

export type WebNotificationSource = {
  sourceCampaign: SourceCampaign;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webNotificationSourceSchema: Schema<WebNotificationSource> = s.object<WebNotificationSource>(
  {
    sourceCampaign: sourceCampaignSchema,
    _keysMap: {
      sourceCampaign: "SourceCampaign",
    },
  },
  { additionalProperties: s.json() },
);
