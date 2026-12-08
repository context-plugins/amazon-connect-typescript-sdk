import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the view. */
export const TypeViewSummary = {
  CustomerManaged: "CUSTOMER_MANAGED",
  AwsManaged: "AWS_MANAGED",
} as const;
export type TypeViewSummary = (typeof TypeViewSummary)[keyof typeof TypeViewSummary] | (string & {});

export const typeViewSummarySchema: EnumSchema<TypeViewSummary> = s.enumOf<TypeViewSummary>(TypeViewSummary);
