import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A condition that filters views by their type. */
export const ViewTypeCondition = {
  CustomerManaged: "CUSTOMER_MANAGED",
  AwsManaged: "AWS_MANAGED",
} as const;
export type ViewTypeCondition = (typeof ViewTypeCondition)[keyof typeof ViewTypeCondition] | (string & {});

export const viewTypeConditionSchema: EnumSchema<ViewTypeCondition> =
  s.enumOf<ViewTypeCondition>(ViewTypeCondition);
