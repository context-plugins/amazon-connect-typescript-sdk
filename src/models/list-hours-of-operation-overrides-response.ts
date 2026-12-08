import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hoursOfOperationOverrideSchema,
  type HoursOfOperationOverride,
} from "./hours-of-operation-override.js";

export type ListHoursOfOperationOverridesResponse = {
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** Information about the hours of operation override. */
  hoursOfOperationOverrideList?: HoursOfOperationOverride[];
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listHoursOfOperationOverridesResponseSchema: Schema<ListHoursOfOperationOverridesResponse> =
  s.object<ListHoursOfOperationOverridesResponse>(
    {
      nextToken: s.optional(s.string()),
      hoursOfOperationOverrideList: s.optional(s.array(s.lazy(() => hoursOfOperationOverrideSchema))),
      lastModifiedRegion: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      _keysMap: {
        nextToken: "NextToken",
        hoursOfOperationOverrideList: "HoursOfOperationOverrideList",
        lastModifiedRegion: "LastModifiedRegion",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
