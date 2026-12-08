import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeAwsmanagedSchema, type TypeAwsmanaged } from "./type-awsmanaged.js";

export type SecurityProfileSummary = {
  /** The identifier of the security profile. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the security profile. */
  arn?: string;
  /** The name of the security profile. */
  name?: string;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** The type of the security profile: AWS_MANAGED or CUSTOMER_MANAGED. */
  type?: TypeAwsmanaged;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityProfileSummarySchema: Schema<SecurityProfileSummary> = s.object<SecurityProfileSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeAwsmanagedSchema)),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
