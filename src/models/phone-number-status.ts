import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServicePhoneNumberApiSchema,
  type StatusAmazonConnectServicePhoneNumberApi,
} from "./status-amazon-connect-service-phone-number-api.js";

export type PhoneNumberStatus = {
  /** The status. */
  status?: StatusAmazonConnectServicePhoneNumberApi;
  /** The status message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberStatusSchema: Schema<PhoneNumberStatus> = s.object<PhoneNumberStatus>(
  {
    status: s.optional(s.lazy(() => statusAmazonConnectServicePhoneNumberApiSchema)),
    message: s.optional(s.string()),
    _keysMap: {
      status: "Status",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
