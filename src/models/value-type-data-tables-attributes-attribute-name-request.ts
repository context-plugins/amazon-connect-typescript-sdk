import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The updated value type for the attribute. When changing value types, existing values are not
 * deleted but may return default values if incompatible.
 */
export const ValueTypeDataTablesAttributesAttributeNameRequest = {
  Text: "TEXT",
  Number: "NUMBER",
  Boolean: "BOOLEAN",
  TextList: "TEXT_LIST",
  NumberList: "NUMBER_LIST",
} as const;
export type ValueTypeDataTablesAttributesAttributeNameRequest =
  | (typeof ValueTypeDataTablesAttributesAttributeNameRequest)[keyof typeof ValueTypeDataTablesAttributesAttributeNameRequest]
  | (string & {});

export const valueTypeDataTablesAttributesAttributeNameRequestSchema: EnumSchema<ValueTypeDataTablesAttributesAttributeNameRequest> =
  s.enumOf<ValueTypeDataTablesAttributesAttributeNameRequest>(
    ValueTypeDataTablesAttributesAttributeNameRequest,
  );
