import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type CreatedByInfo = {
  /** An agent ARN representing a connect user. */
  connectUserArn?: string;
  /**
   * STS or IAM ARN representing the identity of API Caller. SDK users cannot populate this and this
   * value is calculated automatically if ConnectUserArn is not provided.
   */
  awsIdentityArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createdByInfoSchema: Schema<CreatedByInfo> = s.object<CreatedByInfo>(
  {
    connectUserArn: s.optional(s.string()),
    awsIdentityArn: s.optional(s.string()),
    _keysMap: {
      connectUserArn: "ConnectUserArn",
      awsIdentityArn: "AWSIdentityArn",
    },
  },
  { additionalProperties: s.json() },
);
