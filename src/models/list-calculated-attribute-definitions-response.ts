import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listCalculatedAttributeDefinitionItemSchema,
  type ListCalculatedAttributeDefinitionItem,
} from "./list-calculated-attribute-definition-item.js";

export type ListCalculatedAttributeDefinitionsResponse = {
  /** The list of calculated attribute definitions. */
  items?: ListCalculatedAttributeDefinitionItem[];
  /** The pagination token from the previous call to ListCalculatedAttributeDefinitions. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCalculatedAttributeDefinitionsResponseSchema: Schema<ListCalculatedAttributeDefinitionsResponse> =
  s.object<ListCalculatedAttributeDefinitionsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => listCalculatedAttributeDefinitionItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
