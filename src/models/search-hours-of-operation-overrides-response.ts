import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hoursOfOperationOverrideSchema,
  type HoursOfOperationOverride,
} from "./hours-of-operation-override.js";

export type SearchHoursOfOperationOverridesResponse = {
  /** Information about the hours of operations overrides. */
  hoursOfOperationOverrides?: HoursOfOperationOverride[];
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The total number of hours of operations which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchHoursOfOperationOverridesResponseSchema: Schema<SearchHoursOfOperationOverridesResponse> =
  s.object<SearchHoursOfOperationOverridesResponse>(
    {
      hoursOfOperationOverrides: s.optional(s.array(s.lazy(() => hoursOfOperationOverrideSchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        hoursOfOperationOverrides: "HoursOfOperationOverrides",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
