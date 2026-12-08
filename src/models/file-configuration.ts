import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FileConfiguration = {
  /** Identifiers for the source folders to pull all files from recursively. */
  folders: string[];
  /** Restrictions for what files should be pulled from the source. */
  filters?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileConfigurationSchema: Schema<FileConfiguration> = s.object<FileConfiguration>(
  {
    folders: s.array(s.string()),
    filters: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      folders: "Folders",
      filters: "Filters",
    },
  },
  { additionalProperties: s.json() },
);
