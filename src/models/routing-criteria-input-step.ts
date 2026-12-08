import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  routingCriteriaInputStepExpirySchema,
  type RoutingCriteriaInputStepExpiry,
} from "./routing-criteria-input-step-expiry.js";

export type RoutingCriteriaInputStep = {
  expiry?: RoutingCriteriaInputStepExpiry;
  expression?: Expression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingCriteriaInputStepSchema: Schema<RoutingCriteriaInputStep> =
  s.object<RoutingCriteriaInputStep>(
    {
      expiry: s.optional(s.lazy(() => routingCriteriaInputStepExpirySchema)),
      expression: s.optional(s.lazy(() => expressionSchema)),
      _keysMap: {
        expiry: "Expiry",
        expression: "Expression",
      },
    },
    { additionalProperties: s.json() },
  );
