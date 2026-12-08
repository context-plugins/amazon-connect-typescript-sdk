import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityProfileSchema, type SecurityProfile } from "./security-profile.js";

export type DescribeSecurityProfileResponse = {
  securityProfile?: SecurityProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSecurityProfileResponseSchema: Schema<DescribeSecurityProfileResponse> =
  s.object<DescribeSecurityProfileResponse>(
    {
      securityProfile: s.optional(s.lazy(() => securityProfileSchema)),
      _keysMap: {
        securityProfile: "SecurityProfile",
      },
    },
    { additionalProperties: s.json() },
  );
