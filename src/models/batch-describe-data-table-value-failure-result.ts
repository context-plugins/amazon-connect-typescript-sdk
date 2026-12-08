import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { primaryValueSchema, type PrimaryValue } from "./primary-value.js";

export type BatchDescribeDataTableValueFailureResult = {
  /** The result's primary values. */
  primaryValues: PrimaryValue[];
  /** The result's attribute name. */
  attributeName: string;
  /** The result's message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDescribeDataTableValueFailureResultSchema: Schema<BatchDescribeDataTableValueFailureResult> =
  s.object<BatchDescribeDataTableValueFailureResult>(
    {
      primaryValues: s.array(s.lazy(() => primaryValueSchema)),
      attributeName: s.string(),
      message: s.string(),
      _keysMap: {
        primaryValues: "PrimaryValues",
        attributeName: "AttributeName",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
