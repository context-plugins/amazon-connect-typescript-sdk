import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AliasConfiguration = {
  /** The email address ID. */
  emailAddressId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aliasConfigurationSchema: Schema<AliasConfiguration> = s.object<AliasConfiguration>(
  {
    emailAddressId: s.string(),
    _keysMap: {
      emailAddressId: "EmailAddressId",
    },
  },
  { additionalProperties: s.json() },
);
