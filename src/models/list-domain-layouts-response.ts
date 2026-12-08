import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { layoutItemSchema, type LayoutItem } from "./layout-item.js";

export type ListDomainLayoutsResponse = {
  /** Contains summary information about an EventStream. */
  items?: LayoutItem[];
  /** Identifies the next page of results to return. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDomainLayoutsResponseSchema: Schema<ListDomainLayoutsResponse> =
  s.object<ListDomainLayoutsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => layoutItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
