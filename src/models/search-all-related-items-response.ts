import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchAllRelatedItemsResponseItemSchema,
  type SearchAllRelatedItemsResponseItem,
} from "./search-all-related-items-response-item.js";

export type SearchAllRelatedItemsResponse = {
  /** The token for the next set of results. This is null if there are no more results to return. */
  nextToken?: string;
  /** A list of items related to a case. */
  relatedItems: SearchAllRelatedItemsResponseItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchAllRelatedItemsResponseSchema: Schema<SearchAllRelatedItemsResponse> =
  s.object<SearchAllRelatedItemsResponse>(
    {
      nextToken: s.optional(s.string()),
      relatedItems: s.array(s.lazy(() => searchAllRelatedItemsResponseItemSchema)),
    },
    { additionalProperties: s.json() },
  );
