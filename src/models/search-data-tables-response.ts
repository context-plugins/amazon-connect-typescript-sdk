import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTableAmazonConnectServiceOperationsApiSchema,
  type DataTableAmazonConnectServiceOperationsApi,
} from "./data-table-amazon-connect-service-operations-api.js";

export type SearchDataTablesResponse = {
  /**
   * An array of data tables matching the search criteria with the same structure as DescribeTable
   * except Version, VersionDescription, and LockVersion are omitted.
   */
  dataTables?: DataTableAmazonConnectServiceOperationsApi[];
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** The approximate number of data tables that matched the search criteria. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchDataTablesResponseSchema: Schema<SearchDataTablesResponse> =
  s.object<SearchDataTablesResponse>(
    {
      dataTables: s.optional(s.array(s.lazy(() => dataTableAmazonConnectServiceOperationsApiSchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        dataTables: "DataTables",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
