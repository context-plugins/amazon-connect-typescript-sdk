import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PredefinedAttributeSummary = {
  /** The name of the predefined attribute. */
  name?: string;
  /** Last modified time. */
  lastModifiedTime?: Date;
  /** Last modified region. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predefinedAttributeSummarySchema: Schema<PredefinedAttributeSummary> =
  s.object<PredefinedAttributeSummary>(
    {
      name: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
