import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { primaryValueSchema, type PrimaryValue } from "./primary-value.js";
import {
  valueTypeAmazonConnectServiceValuesApiSchema,
  type ValueTypeAmazonConnectServiceValuesApi,
} from "./value-type-amazon-connect-service-values-api.js";

export type DataTableEvaluatedValue = {
  /** The value's record ID. */
  recordId: string;
  /** The value's primary values. */
  primaryValues: PrimaryValue[];
  /** The value's attribute name. */
  attributeName: string;
  /** The value's value type. */
  valueType: ValueTypeAmazonConnectServiceValuesApi;
  /** The value's found. */
  found: boolean;
  /** The value's error. */
  error: boolean;
  /** The value's evaluated value. */
  evaluatedValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTableEvaluatedValueSchema: Schema<DataTableEvaluatedValue> =
  s.object<DataTableEvaluatedValue>(
    {
      recordId: s.string(),
      primaryValues: s.array(s.lazy(() => primaryValueSchema)),
      attributeName: s.string(),
      valueType: valueTypeAmazonConnectServiceValuesApiSchema,
      found: s.boolean(),
      error: s.boolean(),
      evaluatedValue: s.string(),
      _keysMap: {
        recordId: "RecordId",
        primaryValues: "PrimaryValues",
        attributeName: "AttributeName",
        valueType: "ValueType",
        found: "Found",
        error: "Error",
        evaluatedValue: "EvaluatedValue",
      },
    },
    { additionalProperties: s.json() },
  );
