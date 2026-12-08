import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectCampaignsEncryptionConfigSchema,
  type ConnectCampaignsEncryptionConfig,
} from "./connect-campaigns-encryption-config.js";

export type V2ConnectInstanceOnboardingRequest = {
  encryptionConfig: ConnectCampaignsEncryptionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ConnectInstanceOnboardingRequestSchema: Schema<V2ConnectInstanceOnboardingRequest> =
  s.object<V2ConnectInstanceOnboardingRequest>(
    {
      encryptionConfig: connectCampaignsEncryptionConfigSchema,
    },
    { additionalProperties: s.json() },
  );
