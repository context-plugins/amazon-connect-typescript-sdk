import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableEvaluatedValueSchema, type DataTableEvaluatedValue } from "./data-table-evaluated-value.js";

export type EvaluateDataTableValuesResponse = {
  /** A list of evaluated values with their computed results, error information, and metadata. */
  values: DataTableEvaluatedValue[];
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluateDataTableValuesResponseSchema: Schema<EvaluateDataTableValuesResponse> =
  s.object<EvaluateDataTableValuesResponse>(
    {
      values: s.array(s.lazy(() => dataTableEvaluatedValueSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        values: "Values",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
