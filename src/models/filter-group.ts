import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterDimensionSchema, type FilterDimension } from "./filter-dimension.js";
import {
  typeAmazonConnectServiceCalculatedAttributesApiSchema,
  type TypeAmazonConnectServiceCalculatedAttributesApi,
} from "./type-amazon-connect-service-calculated-attributes-api.js";

export type FilterGroup = {
  /** The type of logical relationship between the dimensions of the Filter group. */
  type: TypeAmazonConnectServiceCalculatedAttributesApi;
  /** Object that holds the attributes to filter on. */
  dimensions: FilterDimension[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterGroupSchema: Schema<FilterGroup> = s.object<FilterGroup>(
  {
    type: typeAmazonConnectServiceCalculatedAttributesApiSchema,
    dimensions: s.array(s.lazy(() => filterDimensionSchema)),
    _keysMap: {
      type: "Type",
      dimensions: "Dimensions",
    },
  },
  { additionalProperties: s.json() },
);
