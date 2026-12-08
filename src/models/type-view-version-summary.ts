import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the view version. */
export const TypeViewVersionSummary = {
  CustomerManaged: "CUSTOMER_MANAGED",
  AwsManaged: "AWS_MANAGED",
} as const;
export type TypeViewVersionSummary =
  | (typeof TypeViewVersionSummary)[keyof typeof TypeViewVersionSummary]
  | (string & {});

export const typeViewVersionSummarySchema: EnumSchema<TypeViewVersionSummary> =
  s.enumOf<TypeViewVersionSummary>(TypeViewVersionSummary);
