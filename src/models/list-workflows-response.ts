import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listWorkflowsItemSchema, type ListWorkflowsItem } from "./list-workflows-item.js";

export type ListWorkflowsResponse = {
  /** List containing workflow details. */
  items?: ListWorkflowsItem[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkflowsResponseSchema: Schema<ListWorkflowsResponse> = s.object<ListWorkflowsResponse>(
  {
    items: s.optional(s.array(s.lazy(() => listWorkflowsItemSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
