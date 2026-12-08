import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hoursOfOperationsIdentifierSchema,
  type HoursOfOperationsIdentifier,
} from "./hours-of-operations-identifier.js";

export type ListChildHoursOfOperationsResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Information about the hours of operation. */
  childHoursOfOperationsSummaryList?: HoursOfOperationsIdentifier[];
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listChildHoursOfOperationsResponseSchema: Schema<ListChildHoursOfOperationsResponse> =
  s.object<ListChildHoursOfOperationsResponse>(
    {
      nextToken: s.optional(s.string()),
      childHoursOfOperationsSummaryList: s.optional(s.array(s.lazy(() => hoursOfOperationsIdentifierSchema))),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        nextToken: "NextToken",
        childHoursOfOperationsSummaryList: "ChildHoursOfOperationsSummaryList",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
