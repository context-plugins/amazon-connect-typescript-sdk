import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectCampaignsEncryptionConfigSchema,
  type ConnectCampaignsEncryptionConfig,
} from "./connect-campaigns-encryption-config.js";

export type InstanceConfig = {
  connectInstanceId: string;
  serviceLinkedRoleArn: string;
  encryptionConfig: ConnectCampaignsEncryptionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceConfigSchema: Schema<InstanceConfig> = s.object<InstanceConfig>(
  {
    connectInstanceId: s.string(),
    serviceLinkedRoleArn: s.string(),
    encryptionConfig: connectCampaignsEncryptionConfigSchema,
  },
  { additionalProperties: s.json() },
);
