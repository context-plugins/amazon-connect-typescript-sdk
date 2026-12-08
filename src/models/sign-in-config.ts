import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signInDistributionSchema, type SignInDistribution } from "./sign-in-distribution.js";

export type SignInConfig = {
  /** Information about traffic distributions. */
  distributions: SignInDistribution[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signInConfigSchema: Schema<SignInConfig> = s.object<SignInConfig>(
  {
    distributions: s.array(s.lazy(() => signInDistributionSchema)),
    _keysMap: {
      distributions: "Distributions",
    },
  },
  { additionalProperties: s.json() },
);
