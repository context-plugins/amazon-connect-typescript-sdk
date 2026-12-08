import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { primaryValueSchema, type PrimaryValue } from "./primary-value.js";

export type DataTableValueIdentifier = {
  /** The identifier's primary values. */
  primaryValues?: PrimaryValue[];
  /** The identifier's attribute name. */
  attributeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTableValueIdentifierSchema: Schema<DataTableValueIdentifier> =
  s.object<DataTableValueIdentifier>(
    {
      primaryValues: s.optional(s.array(s.lazy(() => primaryValueSchema))),
      attributeName: s.string(),
      _keysMap: {
        primaryValues: "PrimaryValues",
        attributeName: "AttributeName",
      },
    },
    { additionalProperties: s.json() },
  );
