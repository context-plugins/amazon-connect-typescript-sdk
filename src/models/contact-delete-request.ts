import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactFieldSchema, type ContactField } from "./contact-field.js";

export type ContactDeleteRequest = {
  /**
   * The categories of PII to redact from the contact. Specify one or more of the following values:
   * CUSTOMER_ENDPOINT – The customer's contact endpoint. ADDITIONAL_EMAIL_RECIPIENTS – Additional
   * recipients on an email contact (email channel only). EMAIL_SUBJECT – The subject line of an
   * email contact (email channel only).
   */
  contactFields: ContactField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDeleteRequestSchema: Schema<ContactDeleteRequest> = s.object<ContactDeleteRequest>(
  {
    contactFields: s.array(s.lazy(() => contactFieldSchema)),
    _keysMap: {
      contactFields: "ContactFields",
    },
  },
  { additionalProperties: s.json() },
);
