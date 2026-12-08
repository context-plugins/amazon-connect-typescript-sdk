import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contentTypeAmazonConnectServiceObjectTypesApiSchema,
  type ContentTypeAmazonConnectServiceObjectTypesApi,
} from "./content-type-amazon-connect-service-object-types-api.js";

export type ObjectTypeField = {
  /**
   * A field of a ProfileObject. For example: _source.FirstName, where “_source” is a
   * ProfileObjectType of a Zendesk user and “FirstName” is a field in that ObjectType.
   */
  source?: string;
  /**
   * The location of the data in the standard ProfileObject model. For example:
   * _profile.Address.PostalCode. Do not include sensitive or personally identifiable information
   * (PII) in the target field name.
   */
  target?: string;
  /** The content type of the field. Used for determining equality when searching. */
  contentType?: ContentTypeAmazonConnectServiceObjectTypesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const objectTypeFieldSchema: Schema<ObjectTypeField> = s.object<ObjectTypeField>(
  {
    source: s.optional(s.string()),
    target: s.optional(s.string()),
    contentType: s.optional(s.lazy(() => contentTypeAmazonConnectServiceObjectTypesApiSchema)),
    _keysMap: {
      source: "Source",
      target: "Target",
      contentType: "ContentType",
    },
  },
  { additionalProperties: s.json() },
);
