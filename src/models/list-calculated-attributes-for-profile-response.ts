import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listCalculatedAttributeForProfileItemSchema,
  type ListCalculatedAttributeForProfileItem,
} from "./list-calculated-attribute-for-profile-item.js";

export type ListCalculatedAttributesForProfileResponse = {
  /** The list of calculated attributes. */
  items?: ListCalculatedAttributeForProfileItem[];
  /** The pagination token from the previous call to ListCalculatedAttributesForProfile. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCalculatedAttributesForProfileResponseSchema: Schema<ListCalculatedAttributesForProfileResponse> =
  s.object<ListCalculatedAttributesForProfileResponse>(
    {
      items: s.optional(s.array(s.lazy(() => listCalculatedAttributeForProfileItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
