import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhoneNumberMetadataRequest = {
  /** The description of the phone number. */
  phoneNumberDescription?: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberMetadataRequestSchema: Schema<PhoneNumberMetadataRequest> =
  s.object<PhoneNumberMetadataRequest>(
    {
      phoneNumberDescription: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        phoneNumberDescription: "PhoneNumberDescription",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
