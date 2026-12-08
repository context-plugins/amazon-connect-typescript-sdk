import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeSchema, type ActionType } from "./action-type.js";

export type ActionSummary = {
  /** The action type. */
  actionType: ActionType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSummarySchema: Schema<ActionSummary> = s.object<ActionSummary>(
  {
    actionType: actionTypeSchema,
    _keysMap: {
      actionType: "ActionType",
    },
  },
  { additionalProperties: s.json() },
);
