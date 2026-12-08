import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeAwsmanagedSchema, type TypeAwsmanaged } from "./type-awsmanaged.js";

export type SecurityProfileSearchSummary = {
  /** The identifier of the security profile. */
  id?: string;
  /** The organization resource identifier. */
  organizationResourceId?: string;
  /** The Amazon Resource Name (ARN) of the security profile. */
  arn?: string;
  /** The name of the security profile. */
  securityProfileName?: string;
  /** The description of the security profile. */
  description?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** The type of the security profile: AWS_MANAGED or CUSTOMER_MANAGED. */
  type?: TypeAwsmanaged;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityProfileSearchSummarySchema: Schema<SecurityProfileSearchSummary> =
  s.object<SecurityProfileSearchSummary>(
    {
      id: s.optional(s.string()),
      organizationResourceId: s.optional(s.string()),
      arn: s.optional(s.string()),
      securityProfileName: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      type: s.optional(s.lazy(() => typeAwsmanagedSchema)),
      _keysMap: {
        id: "Id",
        organizationResourceId: "OrganizationResourceId",
        arn: "Arn",
        securityProfileName: "SecurityProfileName",
        description: "Description",
        tags: "Tags",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
