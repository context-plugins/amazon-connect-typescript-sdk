import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSecurityProfileResponse = {
  /** The identifier for the security profle. */
  securityProfileId?: string;
  /** The Amazon Resource Name (ARN) for the security profile. */
  securityProfileArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSecurityProfileResponseSchema: Schema<CreateSecurityProfileResponse> =
  s.object<CreateSecurityProfileResponse>(
    {
      securityProfileId: s.optional(s.string()),
      securityProfileArn: s.optional(s.string()),
      _keysMap: {
        securityProfileId: "SecurityProfileId",
        securityProfileArn: "SecurityProfileArn",
      },
    },
    { additionalProperties: s.json() },
  );
