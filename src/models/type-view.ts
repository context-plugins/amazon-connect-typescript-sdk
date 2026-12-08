import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the view - CUSTOMER_MANAGED. */
export const TypeView = {
  CustomerManaged: "CUSTOMER_MANAGED",
  AwsManaged: "AWS_MANAGED",
} as const;
export type TypeView = (typeof TypeView)[keyof typeof TypeView] | (string & {});

export const typeViewSchema: EnumSchema<TypeView> = s.enumOf<TypeView>(TypeView);
