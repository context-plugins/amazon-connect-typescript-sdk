import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeAvailableFilterSchema, type TypeAvailableFilter } from "./type-available-filter.js";

export type AvailableFilterAmazonConnectServiceOperationsApi = {
  /** The identifier of the filter. */
  id?: string;
  /** The type of the filter. Valid values: METRIC_LEVEL | RESOURCE_LEVEL. */
  type?: TypeAvailableFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availableFilterAmazonConnectServiceOperationsApiSchema: Schema<AvailableFilterAmazonConnectServiceOperationsApi> =
  s.object<AvailableFilterAmazonConnectServiceOperationsApi>(
    {
      id: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeAvailableFilterSchema)),
      _keysMap: {
        id: "Id",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
