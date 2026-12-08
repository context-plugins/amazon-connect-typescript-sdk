import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTableValueEvaluationSetSchema,
  type DataTableValueEvaluationSet,
} from "./data-table-value-evaluation-set.js";

export type DataTablesValuesEvaluateRequest = {
  /** A list of value evaluation sets specifying which primary values and attributes to evaluate. */
  values: DataTableValueEvaluationSet[];
  /**
   * Optional IANA timezone identifier to use when resolving time based dynamic values. Defaults to
   * the data table time zone if not provided.
   */
  timeZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesValuesEvaluateRequestSchema: Schema<DataTablesValuesEvaluateRequest> =
  s.object<DataTablesValuesEvaluateRequest>(
    {
      values: s.array(s.lazy(() => dataTableValueEvaluationSetSchema)),
      timeZone: s.optional(s.string()),
      _keysMap: {
        values: "Values",
        timeZone: "TimeZone",
      },
    },
    { additionalProperties: s.json() },
  );
