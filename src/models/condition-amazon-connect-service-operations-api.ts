import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { numberConditionSchema, type NumberCondition } from "./number-condition.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type ConditionAmazonConnectServiceOperationsApi = {
  stringCondition?: StringCondition;
  numberCondition?: NumberCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionAmazonConnectServiceOperationsApiSchema: Schema<ConditionAmazonConnectServiceOperationsApi> =
  s.object<ConditionAmazonConnectServiceOperationsApi>(
    {
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      numberCondition: s.optional(s.lazy(() => numberConditionSchema)),
      _keysMap: {
        stringCondition: "StringCondition",
        numberCondition: "NumberCondition",
      },
    },
    { additionalProperties: s.json() },
  );
