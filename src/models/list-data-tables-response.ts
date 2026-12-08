import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableSummarySchema, type DataTableSummary } from "./data-table-summary.js";

export type ListDataTablesResponse = {
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /**
   * A list of data table summaries containing basic information about each table including ID, ARN,
   * name, and modification details.
   */
  dataTableSummaryList: DataTableSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataTablesResponseSchema: Schema<ListDataTablesResponse> = s.object<ListDataTablesResponse>(
  {
    nextToken: s.optional(s.string()),
    dataTableSummaryList: s.array(s.lazy(() => dataTableSummarySchema)),
    _keysMap: {
      nextToken: "NextToken",
      dataTableSummaryList: "DataTableSummaryList",
    },
  },
  { additionalProperties: s.json() },
);
