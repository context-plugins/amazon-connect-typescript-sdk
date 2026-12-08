import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhoneNumberImportRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The claimed phone number ARN being imported from the external service, such as Amazon Web
   * Services End User Messaging. If it is from Amazon Web Services End User Messaging, it looks
   * like the ARN of the phone number to import from Amazon Web Services End User Messaging.
   */
  sourcePhoneNumberArn: string;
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
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberImportRequestSchema: Schema<PhoneNumberImportRequest> =
  s.object<PhoneNumberImportRequest>(
    {
      instanceId: s.string(),
      sourcePhoneNumberArn: s.string(),
      phoneNumberDescription: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        sourcePhoneNumberArn: "SourcePhoneNumberArn",
        phoneNumberDescription: "PhoneNumberDescription",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
