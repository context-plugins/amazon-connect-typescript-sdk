import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the security profile: AWS_MANAGED or CUSTOMER_MANAGED. */
export const TypeAwsmanaged = {
  AwsManaged: "AWS_MANAGED",
  CustomerManaged: "CUSTOMER_MANAGED",
} as const;
export type TypeAwsmanaged = (typeof TypeAwsmanaged)[keyof typeof TypeAwsmanaged] | (string & {});

export const typeAwsmanagedSchema: EnumSchema<TypeAwsmanaged> = s.enumOf<TypeAwsmanaged>(TypeAwsmanaged);
