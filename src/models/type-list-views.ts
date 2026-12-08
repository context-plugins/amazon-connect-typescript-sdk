import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeListViews = {
  CustomerManaged: "CUSTOMER_MANAGED",
  AwsManaged: "AWS_MANAGED",
} as const;
export type TypeListViews = (typeof TypeListViews)[keyof typeof TypeListViews] | (string & {});

export const typeListViewsSchema: EnumSchema<TypeListViews> = s.enumOf<TypeListViews>(TypeListViews);
