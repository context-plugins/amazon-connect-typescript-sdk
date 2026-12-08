import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerProfilesIntegrationIdentifierSchema,
  type CustomerProfilesIntegrationIdentifier,
} from "./customer-profiles-integration-identifier.js";
import {
  lambdaIntegrationIdentifierSchema,
  type LambdaIntegrationIdentifier,
} from "./lambda-integration-identifier.js";
import {
  qConnectIntegrationIdentifierSchema,
  type QConnectIntegrationIdentifier,
} from "./qconnect-integration-identifier.js";

/** Exactly one member is set. */
export type IntegrationIdentifier = {
  customerProfiles?: CustomerProfilesIntegrationIdentifier;
  qConnect?: QConnectIntegrationIdentifier;
  lambda?: LambdaIntegrationIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrationIdentifierSchema: Schema<IntegrationIdentifier> = s.object<IntegrationIdentifier>(
  {
    customerProfiles: s.optional(s.lazy(() => customerProfilesIntegrationIdentifierSchema)),
    qConnect: s.optional(s.lazy(() => qConnectIntegrationIdentifierSchema)),
    lambda: s.optional(s.lazy(() => lambdaIntegrationIdentifierSchema)),
  },
  { additionalProperties: s.json() },
);
