import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeSchema, type DataType } from "./data-type.js";
import {
  orderAmazonConnectServiceSegmentDefinitionsApiSchema,
  type OrderAmazonConnectServiceSegmentDefinitionsApi,
} from "./order-amazon-connect-service-segment-definitions-api.js";
import { typeSortAttributeSchema, type TypeSortAttribute } from "./type-sort-attribute.js";

export type SortAttribute = {
  /** The name of the attribute to sort by. */
  name: string;
  /** The data type of the sort attribute (e.g., string, number, date). */
  dataType?: DataType;
  /** The sort order for the attribute (ascending or descending). */
  order: OrderAmazonConnectServiceSegmentDefinitionsApi;
  /** The type of attribute (e.g., profile, calculated). */
  type?: TypeSortAttribute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortAttributeSchema: Schema<SortAttribute> = s.object<SortAttribute>(
  {
    name: s.string(),
    dataType: s.optional(s.lazy(() => dataTypeSchema)),
    order: orderAmazonConnectServiceSegmentDefinitionsApiSchema,
    type: s.optional(s.lazy(() => typeSortAttributeSchema)),
    _keysMap: {
      name: "Name",
      dataType: "DataType",
      order: "Order",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
