import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LocalTimeZoneConfig = {
  defaultTimeZone?: string;
  localTimeZoneDetection?: string[];
  localTimeZoneDetectionScope?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localTimeZoneConfigSchema: Schema<LocalTimeZoneConfig> = s.object<LocalTimeZoneConfig>(
  {
    defaultTimeZone: s.optional(s.string()),
    localTimeZoneDetection: s.optional(s.array(s.string())),
    localTimeZoneDetectionScope: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
