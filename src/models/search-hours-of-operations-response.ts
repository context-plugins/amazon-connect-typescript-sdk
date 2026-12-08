import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hoursOfOperationSchema, type HoursOfOperation } from "./hours-of-operation.js";

export type SearchHoursOfOperationsResponse = {
  /** Information about the hours of operations. */
  hoursOfOperations?: HoursOfOperation[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of hours of operations which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchHoursOfOperationsResponseSchema: Schema<SearchHoursOfOperationsResponse> =
  s.object<SearchHoursOfOperationsResponse>(
    {
      hoursOfOperations: s.optional(s.array(s.lazy(() => hoursOfOperationSchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        hoursOfOperations: "HoursOfOperations",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
