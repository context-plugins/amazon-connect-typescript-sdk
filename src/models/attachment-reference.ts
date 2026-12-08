import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceContactsApiSchema,
  type StatusAmazonConnectServiceContactsApi,
} from "./status-amazon-connect-service-contacts-api.js";

export type AttachmentReference = {
  /** Identifier of the attachment reference. */
  name?: string;
  /** The location path of the attachment reference. */
  value?: string;
  /** Status of the attachment reference type. */
  status?: StatusAmazonConnectServiceContactsApi;
  /** The Amazon Resource Name (ARN) of the attachment reference. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentReferenceSchema: Schema<AttachmentReference> = s.object<AttachmentReference>(
  {
    name: s.optional(s.string()),
    value: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonConnectServiceContactsApiSchema)),
    arn: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      value: "Value",
      status: "Status",
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
