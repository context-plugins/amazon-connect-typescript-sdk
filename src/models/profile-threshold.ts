import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorSchema, type Operator } from "./operator.js";

export type ProfileThreshold = {
  /** The value of the threshold. */
  value: string;
  /** The operator of the threshold. */
  operator: Operator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileThresholdSchema: Schema<ProfileThreshold> = s.object<ProfileThreshold>(
  {
    value: s.string(),
    operator: operatorSchema,
    _keysMap: {
      value: "Value",
      operator: "Operator",
    },
  },
  { additionalProperties: s.json() },
);
