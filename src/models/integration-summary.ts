import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerProfilesIntegrationSummarySchema,
  type CustomerProfilesIntegrationSummary,
} from "./customer-profiles-integration-summary.js";
import {
  lambdaIntegrationSummarySchema,
  type LambdaIntegrationSummary,
} from "./lambda-integration-summary.js";
import {
  qConnectIntegrationSummarySchema,
  type QConnectIntegrationSummary,
} from "./qconnect-integration-summary.js";

/** Exactly one member is set. */
export type IntegrationSummary = {
  customerProfiles?: CustomerProfilesIntegrationSummary;
  qConnect?: QConnectIntegrationSummary;
  lambda?: LambdaIntegrationSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrationSummarySchema: Schema<IntegrationSummary> = s.object<IntegrationSummary>(
  {
    customerProfiles: s.optional(s.lazy(() => customerProfilesIntegrationSummarySchema)),
    qConnect: s.optional(s.lazy(() => qConnectIntegrationSummarySchema)),
    lambda: s.optional(s.lazy(() => lambdaIntegrationSummarySchema)),
  },
  { additionalProperties: s.json() },
);
