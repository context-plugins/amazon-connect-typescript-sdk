import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SignInDistribution = {
  /** The Amazon Web Services Region of the sign in distribution. */
  region: string;
  /** Whether sign in distribution is enabled. */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signInDistributionSchema: Schema<SignInDistribution> = s.object<SignInDistribution>(
  {
    region: s.string(),
    enabled: s.boolean(),
    _keysMap: {
      region: "Region",
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
