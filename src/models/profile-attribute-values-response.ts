import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueItemSchema, type AttributeValueItem } from "./attribute-value-item.js";

export type ProfileAttributeValuesResponse = {
  /** The name of the domain. */
  domainName?: string;
  /** The attribute name. */
  attributeName?: string;
  /** The items returned as part of the response. */
  items?: AttributeValueItem[];
  /** The status code for the response. */
  statusCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileAttributeValuesResponseSchema: Schema<ProfileAttributeValuesResponse> =
  s.object<ProfileAttributeValuesResponse>(
    {
      domainName: s.optional(s.string()),
      attributeName: s.optional(s.string()),
      items: s.optional(s.array(s.lazy(() => attributeValueItemSchema))),
      statusCode: s.optional(s.int()),
      _keysMap: {
        domainName: "DomainName",
        attributeName: "AttributeName",
        items: "Items",
        statusCode: "StatusCode",
      },
    },
    { additionalProperties: s.json() },
  );
