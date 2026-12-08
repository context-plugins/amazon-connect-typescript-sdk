import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableAttributeSchema, type DataTableAttribute } from "./data-table-attribute.js";

export type ListDataTableAttributesResponse = {
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** A list of data table attributes with their complete configuration and metadata. */
  attributes: DataTableAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataTableAttributesResponseSchema: Schema<ListDataTableAttributesResponse> =
  s.object<ListDataTableAttributesResponse>(
    {
      nextToken: s.optional(s.string()),
      attributes: s.array(s.lazy(() => dataTableAttributeSchema)),
      _keysMap: {
        nextToken: "NextToken",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
