import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactDataRequestSchema, type ContactDataRequest } from "./contact-data-request.js";

export type ContactBatchRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** List of individual contact requests. */
  contactDataRequestList: ContactDataRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactBatchRequestSchema: Schema<ContactBatchRequest> = s.object<ContactBatchRequest>(
  {
    clientToken: s.optional(s.string()),
    contactDataRequestList: s.array(s.lazy(() => contactDataRequestSchema)),
    _keysMap: {
      clientToken: "ClientToken",
      contactDataRequestList: "ContactDataRequestList",
    },
  },
  { additionalProperties: s.json() },
);
