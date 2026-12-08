import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listObjectTypeAttributeItemSchema,
  type ListObjectTypeAttributeItem,
} from "./list-object-type-attribute-item.js";

export type ListObjectTypeAttributesResponse = {
  /** The items returned as part of the response. */
  items?: ListObjectTypeAttributeItem[];
  /** The pagination token from the previous call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listObjectTypeAttributesResponseSchema: Schema<ListObjectTypeAttributesResponse> =
  s.object<ListObjectTypeAttributesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => listObjectTypeAttributeItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
