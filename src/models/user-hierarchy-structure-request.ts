import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hierarchyStructureUpdateSchema,
  type HierarchyStructureUpdate,
} from "./hierarchy-structure-update.js";

export type UserHierarchyStructureRequest = {
  hierarchyStructure: HierarchyStructureUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userHierarchyStructureRequestSchema: Schema<UserHierarchyStructureRequest> =
  s.object<UserHierarchyStructureRequest>(
    {
      hierarchyStructure: hierarchyStructureUpdateSchema,
      _keysMap: {
        hierarchyStructure: "HierarchyStructure",
      },
    },
    { additionalProperties: s.json() },
  );
