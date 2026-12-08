import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HierarchyLevelUpdate = {
  /** The name of the user hierarchy level. Must not be more than 50 characters. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchyLevelUpdateSchema: Schema<HierarchyLevelUpdate> = s.object<HierarchyLevelUpdate>(
  {
    name: s.string(),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
