import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  primaryAttributeValueFilterSchema,
  type PrimaryAttributeValueFilter,
} from "./primary-attribute-value-filter.js";

export type DataTablesValuesListRequest = {
  /** Optional list of specific record IDs to retrieve values for. */
  recordIds?: string[];
  /**
   * Optional filter to retrieve values for records matching specific primary attribute criteria.
   */
  primaryAttributeValues?: PrimaryAttributeValueFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesValuesListRequestSchema: Schema<DataTablesValuesListRequest> =
  s.object<DataTablesValuesListRequest>(
    {
      recordIds: s.optional(s.array(s.string())),
      primaryAttributeValues: s.optional(s.array(s.lazy(() => primaryAttributeValueFilterSchema))),
      _keysMap: {
        recordIds: "RecordIds",
        primaryAttributeValues: "PrimaryAttributeValues",
      },
    },
    { additionalProperties: s.json() },
  );
