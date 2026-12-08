import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionAmazonConnectServiceOperationsApiSchema,
  type ConditionAmazonConnectServiceOperationsApi,
} from "./condition-amazon-connect-service-operations-api.js";
import { targetListTypeSchema, type TargetListType } from "./target-list-type.js";

export type ListCondition = {
  /** The type of target list that will be used to filter the users. */
  targetListType?: TargetListType;
  /** A list of Condition objects which would be applied together with an AND condition. */
  conditions?: ConditionAmazonConnectServiceOperationsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConditionSchema: Schema<ListCondition> = s.object<ListCondition>(
  {
    targetListType: s.optional(s.lazy(() => targetListTypeSchema)),
    conditions: s.optional(s.array(s.lazy(() => conditionAmazonConnectServiceOperationsApiSchema))),
    _keysMap: {
      targetListType: "TargetListType",
      conditions: "Conditions",
    },
  },
  { additionalProperties: s.json() },
);
