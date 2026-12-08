import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchyPathSchema, type HierarchyPath } from "./hierarchy-path.js";

export type HierarchyGroup = {
  /** The identifier of the hierarchy group. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the hierarchy group. */
  arn?: string;
  /** The name of the hierarchy group. */
  name?: string;
  /** The identifier of the level in the hierarchy group. */
  levelId?: string;
  hierarchyPath?: HierarchyPath;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchyGroupSchema: Schema<HierarchyGroup> = s.object<HierarchyGroup>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    levelId: s.optional(s.string()),
    hierarchyPath: s.optional(s.lazy(() => hierarchyPathSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
      levelId: "LevelId",
      hierarchyPath: "HierarchyPath",
      tags: "Tags",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
