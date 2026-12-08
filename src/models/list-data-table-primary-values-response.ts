import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordPrimaryValueSchema, type RecordPrimaryValue } from "./record-primary-value.js";

export type ListDataTablePrimaryValuesResponse = {
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** A list of primary value combinations with their record IDs and modification metadata. */
  primaryValuesList: RecordPrimaryValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataTablePrimaryValuesResponseSchema: Schema<ListDataTablePrimaryValuesResponse> =
  s.object<ListDataTablePrimaryValuesResponse>(
    {
      nextToken: s.optional(s.string()),
      primaryValuesList: s.array(s.lazy(() => recordPrimaryValueSchema)),
      _keysMap: {
        nextToken: "NextToken",
        primaryValuesList: "PrimaryValuesList",
      },
    },
    { additionalProperties: s.json() },
  );
