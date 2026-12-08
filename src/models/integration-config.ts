import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerProfilesIntegrationConfigSchema,
  type CustomerProfilesIntegrationConfig,
} from "./customer-profiles-integration-config.js";
import { lambdaIntegrationConfigSchema, type LambdaIntegrationConfig } from "./lambda-integration-config.js";
import {
  qConnectIntegrationConfigSchema,
  type QConnectIntegrationConfig,
} from "./qconnect-integration-config.js";

/** Exactly one member is set. */
export type IntegrationConfig = {
  customerProfiles?: CustomerProfilesIntegrationConfig;
  qConnect?: QConnectIntegrationConfig;
  lambda?: LambdaIntegrationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrationConfigSchema: Schema<IntegrationConfig> = s.object<IntegrationConfig>(
  {
    customerProfiles: s.optional(s.lazy(() => customerProfilesIntegrationConfigSchema)),
    qConnect: s.optional(s.lazy(() => qConnectIntegrationConfigSchema)),
    lambda: s.optional(s.lazy(() => lambdaIntegrationConfigSchema)),
  },
  { additionalProperties: s.json() },
);
