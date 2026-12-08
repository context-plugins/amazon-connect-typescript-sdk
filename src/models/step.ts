import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expirySchema, type Expiry } from "./expiry.js";
import { expressionSchema, type Expression } from "./expression.js";
import { statusStepSchema, type StatusStep } from "./status-step.js";

export type Step = {
  expiry?: Expiry;
  expression?: Expression;
  /** Represents status of the Routing step. */
  status?: StatusStep;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepSchema: Schema<Step> = s.object<Step>(
  {
    expiry: s.optional(s.lazy(() => expirySchema)),
    expression: s.optional(s.lazy(() => expressionSchema)),
    status: s.optional(s.lazy(() => statusStepSchema)),
    _keysMap: {
      expiry: "Expiry",
      expression: "Expression",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
