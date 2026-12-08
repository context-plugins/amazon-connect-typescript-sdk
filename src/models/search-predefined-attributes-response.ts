import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { predefinedAttributeSchema, type PredefinedAttribute } from "./predefined-attribute.js";

export type SearchPredefinedAttributesResponse = {
  /** Predefined attributes matched by the search criteria. */
  predefinedAttributes?: PredefinedAttribute[];
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The approximate number of predefined attributes which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchPredefinedAttributesResponseSchema: Schema<SearchPredefinedAttributesResponse> =
  s.object<SearchPredefinedAttributesResponse>(
    {
      predefinedAttributes: s.optional(s.array(s.lazy(() => predefinedAttributeSchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        predefinedAttributes: "PredefinedAttributes",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
