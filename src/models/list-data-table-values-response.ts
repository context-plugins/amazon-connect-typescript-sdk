import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableValueSummarySchema, type DataTableValueSummary } from "./data-table-value-summary.js";

export type ListDataTableValuesResponse = {
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /**
   * A list of data table values with their associated metadata, lock versions, and modification
   * details.
   */
  values: DataTableValueSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataTableValuesResponseSchema: Schema<ListDataTableValuesResponse> =
  s.object<ListDataTableValuesResponse>(
    {
      nextToken: s.optional(s.string()),
      values: s.array(s.lazy(() => dataTableValueSummarySchema)),
      _keysMap: {
        nextToken: "NextToken",
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
