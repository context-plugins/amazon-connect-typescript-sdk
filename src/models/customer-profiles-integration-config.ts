import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomerProfilesIntegrationConfig = {
  domainArn: string;
  objectTypeNames: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerProfilesIntegrationConfigSchema: Schema<CustomerProfilesIntegrationConfig> =
  s.object<CustomerProfilesIntegrationConfig>(
    {
      domainArn: s.string(),
      objectTypeNames: s.record(s.string(), s.string()),
    },
    { additionalProperties: s.json() },
  );
