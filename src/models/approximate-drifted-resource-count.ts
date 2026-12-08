import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApproximateDriftedResourceCount = {
  /** The Amazon Web Services Region that the count applies to. */
  region: string;
  /**
   * The approximate number of resources of the requested type that are not yet in sync in the
   * Region. A value of zero means the resources are in sync.
   */
  count: number;
  /** The time, in Unix epoch time, when the count was last calculated. */
  timestamp: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approximateDriftedResourceCountSchema: Schema<ApproximateDriftedResourceCount> =
  s.object<ApproximateDriftedResourceCount>(
    {
      region: s.string(),
      count: s.int(),
      timestamp: s.dateTime(),
      _keysMap: {
        region: "Region",
        count: "Count",
        timestamp: "Timestamp",
      },
    },
    { additionalProperties: s.json() },
  );
