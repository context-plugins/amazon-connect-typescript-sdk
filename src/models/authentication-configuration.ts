import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthenticationConfiguration = {
  /** The minimum threshold needed to successfully authenticate a speaker. */
  acceptanceThreshold: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationConfigurationSchema: Schema<AuthenticationConfiguration> =
  s.object<AuthenticationConfiguration>(
    {
      acceptanceThreshold: s.int(),
      _keysMap: {
        acceptanceThreshold: "AcceptanceThreshold",
      },
    },
    { additionalProperties: s.json() },
  );
