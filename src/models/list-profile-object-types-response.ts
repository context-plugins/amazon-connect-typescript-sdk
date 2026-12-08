import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listProfileObjectTypeItemSchema,
  type ListProfileObjectTypeItem,
} from "./list-profile-object-type-item.js";

export type ListProfileObjectTypesResponse = {
  /** The list of ListProfileObjectTypes instances. */
  items?: ListProfileObjectTypeItem[];
  /** Identifies the next page of results to return. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProfileObjectTypesResponseSchema: Schema<ListProfileObjectTypesResponse> =
  s.object<ListProfileObjectTypesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => listProfileObjectTypeItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
