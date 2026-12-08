import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { integrationIdentifierSchema, type IntegrationIdentifier } from "./integration-identifier.js";

export type V2ConnectInstanceIntegrationsDeleteRequest = {
  /** Exactly one member is set. */
  integrationIdentifier: IntegrationIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ConnectInstanceIntegrationsDeleteRequestSchema: Schema<V2ConnectInstanceIntegrationsDeleteRequest> =
  s.object<V2ConnectInstanceIntegrationsDeleteRequest>(
    {
      integrationIdentifier: integrationIdentifierSchema,
    },
    { additionalProperties: s.json() },
  );
