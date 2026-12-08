import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listProfileObjectsItemSchema, type ListProfileObjectsItem } from "./list-profile-objects-item.js";

export type ListProfileObjectsResponse = {
  /** The list of ListProfileObject instances. */
  items?: ListProfileObjectsItem[];
  /** The pagination token from the previous call to ListProfileObjects. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProfileObjectsResponseSchema: Schema<ListProfileObjectsResponse> =
  s.object<ListProfileObjectsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => listProfileObjectsItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
