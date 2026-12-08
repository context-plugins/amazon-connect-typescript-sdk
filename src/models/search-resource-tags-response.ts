import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSetSchema, type TagSet } from "./tag-set.js";

export type SearchResourceTagsResponse = {
  /** A list of tags used in the Connect Customer instance. */
  tags?: TagSet[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResourceTagsResponseSchema: Schema<SearchResourceTagsResponse> =
  s.object<SearchResourceTagsResponse>(
    {
      tags: s.optional(s.array(s.lazy(() => tagSetSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        tags: "Tags",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
