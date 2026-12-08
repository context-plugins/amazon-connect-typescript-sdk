import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type ListInstanceAttributesResponse = {
  /** The attribute types. */
  attributes?: Attribute[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstanceAttributesResponseSchema: Schema<ListInstanceAttributesResponse> =
  s.object<ListInstanceAttributesResponse>(
    {
      attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        attributes: "Attributes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
