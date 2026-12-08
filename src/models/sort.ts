import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldNameSchema, type FieldName } from "./field-name.js";
import { orderSchema, type Order } from "./order.js";

export type Sort = {
  /** The name of the field on which to sort. */
  fieldName: FieldName;
  /** An ascending or descending sort. */
  order: Order;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortSchema: Schema<Sort> = s.object<Sort>(
  {
    fieldName: fieldNameSchema,
    order: orderSchema,
    _keysMap: {
      fieldName: "FieldName",
      order: "Order",
    },
  },
  { additionalProperties: s.json() },
);
