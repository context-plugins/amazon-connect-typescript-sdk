import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceContactsApiSchema,
  type StatusAmazonConnectServiceContactsApi,
} from "./status-amazon-connect-service-contacts-api.js";
import { typeReferenceSchema, type TypeReference } from "./type-reference.js";

export type Reference = {
  /**
   * A valid value for the reference. For example, for a URL reference, a formatted URL that is
   * displayed to an agent in the Contact Control Panel (CCP).
   */
  value?: string;
  /** The type of the reference. DATE must be of type Epoch timestamp. */
  type: TypeReference;
  /** Status of the attachment reference type. */
  status?: StatusAmazonConnectServiceContactsApi;
  /** The Amazon Resource Name (ARN) of the reference */
  arn?: string;
  /** Relevant details why the reference was not successfully created. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referenceSchema: Schema<Reference> = s.object<Reference>(
  {
    value: s.optional(s.string()),
    type: typeReferenceSchema,
    status: s.optional(s.lazy(() => statusAmazonConnectServiceContactsApiSchema)),
    arn: s.optional(s.string()),
    statusReason: s.optional(s.string()),
    _keysMap: {
      value: "Value",
      type: "Type",
      status: "Status",
      arn: "Arn",
      statusReason: "StatusReason",
    },
  },
  { additionalProperties: s.json() },
);
