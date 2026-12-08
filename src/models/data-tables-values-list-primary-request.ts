import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  primaryAttributeValueFilterSchema,
  type PrimaryAttributeValueFilter,
} from "./primary-attribute-value-filter.js";

export type DataTablesValuesListPrimaryRequest = {
  /**
   * Optional list of specific record IDs to retrieve. Used for CloudFormation to effectively
   * describe records by ID. If NextToken is provided, this parameter is ignored.
   */
  recordIds?: string[];
  /** Optional filter to retrieve primary values matching specific criteria. */
  primaryAttributeValues?: PrimaryAttributeValueFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesValuesListPrimaryRequestSchema: Schema<DataTablesValuesListPrimaryRequest> =
  s.object<DataTablesValuesListPrimaryRequest>(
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
