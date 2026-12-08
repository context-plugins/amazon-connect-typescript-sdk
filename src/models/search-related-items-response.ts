import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchRelatedItemsResponseItemSchema,
  type SearchRelatedItemsResponseItem,
} from "./search-related-items-response-item.js";

export type SearchRelatedItemsResponse = {
  /** The token for the next set of results. This is null if there are no more results to return. */
  nextToken?: string;
  /** A list of items related to a case. */
  relatedItems: SearchRelatedItemsResponseItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchRelatedItemsResponseSchema: Schema<SearchRelatedItemsResponse> =
  s.object<SearchRelatedItemsResponse>(
    {
      nextToken: s.optional(s.string()),
      relatedItems: s.array(s.lazy(() => searchRelatedItemsResponseItemSchema)),
    },
    { additionalProperties: s.json() },
  );
