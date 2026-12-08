import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The value's value type. */
export const ValueTypeAmazonConnectServiceValuesApi = {
  Text: "TEXT",
  Number: "NUMBER",
  Boolean: "BOOLEAN",
  TextList: "TEXT_LIST",
  NumberList: "NUMBER_LIST",
} as const;
export type ValueTypeAmazonConnectServiceValuesApi =
  | (typeof ValueTypeAmazonConnectServiceValuesApi)[keyof typeof ValueTypeAmazonConnectServiceValuesApi]
  | (string & {});

export const valueTypeAmazonConnectServiceValuesApiSchema: EnumSchema<ValueTypeAmazonConnectServiceValuesApi> =
  s.enumOf<ValueTypeAmazonConnectServiceValuesApi>(ValueTypeAmazonConnectServiceValuesApi);
