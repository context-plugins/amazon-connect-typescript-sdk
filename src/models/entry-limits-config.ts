import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EntryLimitsConfig = {
  /**
   * Maximum number of times a participant can enter the campaign. A value of 0 indicates unlimited
   * entries. Values of 1 or greater specify the exact number of entries allowed.
   */
  maxEntryCount: number;
  /** Minimum time interval that must pass before a participant can enter the campaign again. */
  minEntryInterval: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entryLimitsConfigSchema: Schema<EntryLimitsConfig> = s.object<EntryLimitsConfig>(
  {
    maxEntryCount: s.int(),
    minEntryInterval: s.string(),
  },
  { additionalProperties: s.json() },
);
