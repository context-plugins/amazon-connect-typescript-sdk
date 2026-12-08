import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonConnectServiceMetricsApiSchema,
  type TypeAmazonConnectServiceMetricsApi,
} from "./type-amazon-connect-service-metrics-api.js";

export type AvailableFilter = {
  /** The identifier of the filter. */
  id?: string;
  /** The type of the filter. Valid values: METRIC_LEVEL | RESOURCE_LEVEL. */
  type?: TypeAmazonConnectServiceMetricsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availableFilterSchema: Schema<AvailableFilter> = s.object<AvailableFilter>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeAmazonConnectServiceMetricsApiSchema)),
    _keysMap: {
      id: "Id",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
