import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type WorkspaceAssociationSearchCriteria = {
  /** A list of conditions to be met, where at least one condition must be satisfied. */
  orConditions?: WorkspaceAssociationSearchCriteria[];
  /** A list of conditions that must all be satisfied. */
  andConditions?: WorkspaceAssociationSearchCriteria[];
  stringCondition?: StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceAssociationSearchCriteriaSchema: Schema<WorkspaceAssociationSearchCriteria> =
  s.object<WorkspaceAssociationSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => workspaceAssociationSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => workspaceAssociationSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
      },
    },
    { additionalProperties: s.json() },
  );
