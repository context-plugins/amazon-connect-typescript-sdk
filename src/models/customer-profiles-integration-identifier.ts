import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomerProfilesIntegrationIdentifier = {
  domainArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerProfilesIntegrationIdentifierSchema: Schema<CustomerProfilesIntegrationIdentifier> =
  s.object<CustomerProfilesIntegrationIdentifier>(
    {
      domainArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
