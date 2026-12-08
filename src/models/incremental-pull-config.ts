import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IncrementalPullConfig = {
  /**
   * A field that specifies the date time or timestamp field as the criteria to use when importing
   * incremental records from the source.
   */
  datetimeTypeFieldName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const incrementalPullConfigSchema: Schema<IncrementalPullConfig> = s.object<IncrementalPullConfig>(
  {
    datetimeTypeFieldName: s.optional(s.string()),
    _keysMap: {
      datetimeTypeFieldName: "DatetimeTypeFieldName",
    },
  },
  { additionalProperties: s.json() },
);
