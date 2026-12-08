import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { primaryValueResponseSchema, type PrimaryValueResponse } from "./primary-value-response.js";

export type RecordPrimaryValue = {
  /** The value's record ID. */
  recordId?: string;
  /** The value's primary values. */
  primaryValues?: PrimaryValueResponse[];
  /** The value's last modified time. */
  lastModifiedTime?: Date;
  /** The value's last modified region. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordPrimaryValueSchema: Schema<RecordPrimaryValue> = s.object<RecordPrimaryValue>(
  {
    recordId: s.optional(s.string()),
    primaryValues: s.optional(s.array(s.lazy(() => primaryValueResponseSchema))),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      recordId: "RecordId",
      primaryValues: "PrimaryValues",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
