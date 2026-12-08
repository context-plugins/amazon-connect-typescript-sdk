import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hoursOfOperationSummarySchema, type HoursOfOperationSummary } from "./hours-of-operation-summary.js";

export type ListHoursOfOperationsResponse = {
  /** Information about the hours of operation. */
  hoursOfOperationSummaryList?: HoursOfOperationSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listHoursOfOperationsResponseSchema: Schema<ListHoursOfOperationsResponse> =
  s.object<ListHoursOfOperationsResponse>(
    {
      hoursOfOperationSummaryList: s.optional(s.array(s.lazy(() => hoursOfOperationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        hoursOfOperationSummaryList: "HoursOfOperationSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
