import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { segmentDefinitionItemSchema, type SegmentDefinitionItem } from "./segment-definition-item.js";

export type ListSegmentDefinitionsResponse = {
  /** The pagination token from the previous call. */
  nextToken?: string;
  /** List of segment definitions. */
  items?: SegmentDefinitionItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSegmentDefinitionsResponseSchema: Schema<ListSegmentDefinitionsResponse> =
  s.object<ListSegmentDefinitionsResponse>(
    {
      nextToken: s.optional(s.string()),
      items: s.optional(s.array(s.lazy(() => segmentDefinitionItemSchema))),
      _keysMap: {
        nextToken: "NextToken",
        items: "Items",
      },
    },
    { additionalProperties: s.json() },
  );
