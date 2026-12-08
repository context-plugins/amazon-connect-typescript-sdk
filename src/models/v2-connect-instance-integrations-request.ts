import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { integrationConfigSchema, type IntegrationConfig } from "./integration-config.js";

export type V2ConnectInstanceIntegrationsRequest = {
  /** Exactly one member is set. */
  integrationConfig: IntegrationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ConnectInstanceIntegrationsRequestSchema: Schema<V2ConnectInstanceIntegrationsRequest> =
  s.object<V2ConnectInstanceIntegrationsRequest>(
    {
      integrationConfig: integrationConfigSchema,
    },
    { additionalProperties: s.json() },
  );
