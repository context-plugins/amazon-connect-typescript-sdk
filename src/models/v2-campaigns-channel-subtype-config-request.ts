import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSubtypeConfigSchema, type ChannelSubtypeConfig } from "./channel-subtype-config.js";

export type V2CampaignsChannelSubtypeConfigRequest = {
  channelSubtypeConfig: ChannelSubtypeConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsChannelSubtypeConfigRequestSchema: Schema<V2CampaignsChannelSubtypeConfigRequest> =
  s.object<V2CampaignsChannelSubtypeConfigRequest>(
    {
      channelSubtypeConfig: channelSubtypeConfigSchema,
    },
    { additionalProperties: s.json() },
  );
