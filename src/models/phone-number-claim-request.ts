import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhoneNumberClaimRequest = {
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
   * The phone number you want to claim. Phone numbers are formatted [+] [country code] [subscriber
   * number including area code].
   */
  phoneNumber: string;
  /** The description of the phone number. */
  phoneNumberDescription?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs. Pattern:
   * ^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberClaimRequestSchema: Schema<PhoneNumberClaimRequest> =
  s.object<PhoneNumberClaimRequest>(
    {
      targetArn: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      phoneNumber: s.string(),
      phoneNumberDescription: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
      _keysMap: {
        targetArn: "TargetArn",
        instanceId: "InstanceId",
        phoneNumber: "PhoneNumber",
        phoneNumberDescription: "PhoneNumberDescription",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
