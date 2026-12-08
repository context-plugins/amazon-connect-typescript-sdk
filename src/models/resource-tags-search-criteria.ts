import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSearchConditionSchema, type TagSearchCondition } from "./tag-search-condition.js";

export type ResourceTagsSearchCriteria = {
  tagSearchCondition?: TagSearchCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceTagsSearchCriteriaSchema: Schema<ResourceTagsSearchCriteria> =
  s.object<ResourceTagsSearchCriteria>(
    {
      tagSearchCondition: s.optional(s.lazy(() => tagSearchConditionSchema)),
      _keysMap: {
        tagSearchCondition: "TagSearchCondition",
      },
    },
    { additionalProperties: s.json() },
  );
