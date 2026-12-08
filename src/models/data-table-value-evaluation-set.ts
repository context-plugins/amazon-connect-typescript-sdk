import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { primaryValueSchema, type PrimaryValue } from "./primary-value.js";

export type DataTableValueEvaluationSet = {
  /** The set's primary values. */
  primaryValues?: PrimaryValue[];
  /** The set's attribute names. */
  attributeNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTableValueEvaluationSetSchema: Schema<DataTableValueEvaluationSet> =
  s.object<DataTableValueEvaluationSet>(
    {
      primaryValues: s.optional(s.array(s.lazy(() => primaryValueSchema))),
      attributeNames: s.array(s.string()),
      _keysMap: {
        primaryValues: "PrimaryValues",
        attributeNames: "AttributeNames",
      },
    },
    { additionalProperties: s.json() },
  );
