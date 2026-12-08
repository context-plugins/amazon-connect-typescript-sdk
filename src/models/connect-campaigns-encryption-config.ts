import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectCampaignsEncryptionConfig = {
  enabled: boolean;
  encryptionType?: string;
  keyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCampaignsEncryptionConfigSchema: Schema<ConnectCampaignsEncryptionConfig> =
  s.object<ConnectCampaignsEncryptionConfig>(
    {
      enabled: s.boolean(),
      encryptionType: s.optional(s.string()),
      keyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
