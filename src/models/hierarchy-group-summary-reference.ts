import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HierarchyGroupSummaryReference = {
  /** The unique identifier for the hierarchy group. */
  id?: string;
  /** The Amazon Resource Name (ARN) for the hierarchy group. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchyGroupSummaryReferenceSchema: Schema<HierarchyGroupSummaryReference> =
  s.object<HierarchyGroupSummaryReference>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
