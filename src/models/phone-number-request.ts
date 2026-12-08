import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhoneNumberRequest = {
  /**
   * The Amazon Resource Name (ARN) for Connect Customer instances or traffic distribution groups
   * that phone number inbound traffic is routed through. You must enter InstanceId or TargetArn.
   */
  targetArn?: string;
  /**
   * The identifier of the Connect Customer instance that phone numbers are claimed to. You can find
   * the instance ID in the Amazon Resource Name (ARN) of the instance. You must enter InstanceId or
   * TargetArn.
   */
  instanceId?: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberRequestSchema: Schema<PhoneNumberRequest> = s.object<PhoneNumberRequest>(
  {
    targetArn: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    _keysMap: {
      targetArn: "TargetArn",
      instanceId: "InstanceId",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
