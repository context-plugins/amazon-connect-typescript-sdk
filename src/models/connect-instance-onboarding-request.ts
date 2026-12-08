import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectCampaignsEncryptionConfigSchema,
  type ConnectCampaignsEncryptionConfig,
} from "./connect-campaigns-encryption-config.js";

export type ConnectInstanceOnboardingRequest = {
  encryptionConfig: ConnectCampaignsEncryptionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectInstanceOnboardingRequestSchema: Schema<ConnectInstanceOnboardingRequest> =
  s.object<ConnectInstanceOnboardingRequest>(
    {
      encryptionConfig: connectCampaignsEncryptionConfigSchema,
    },
    { additionalProperties: s.json() },
  );
