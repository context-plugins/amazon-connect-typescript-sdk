import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listObjectTypeAttributeValuesItemSchema,
  type ListObjectTypeAttributeValuesItem,
} from "./list-object-type-attribute-values-item.js";

export type ListObjectTypeAttributeValuesResponse = {
  /** A list of unique attribute values sorted on the basis of LastUpdatedAt. */
  items?: ListObjectTypeAttributeValuesItem[];
  /** The pagination token from the previous call to call ListObjectTypeAttributeValues. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listObjectTypeAttributeValuesResponseSchema: Schema<ListObjectTypeAttributeValuesResponse> =
  s.object<ListObjectTypeAttributeValuesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => listObjectTypeAttributeValuesItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
