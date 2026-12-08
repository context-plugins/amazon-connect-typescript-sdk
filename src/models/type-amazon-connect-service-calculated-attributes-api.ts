import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of logical relationship between the dimensions of the Filter group. */
export const TypeAmazonConnectServiceCalculatedAttributesApi = {
  All: "ALL",
  Any: "ANY",
  None: "NONE",
} as const;
export type TypeAmazonConnectServiceCalculatedAttributesApi =
  | (typeof TypeAmazonConnectServiceCalculatedAttributesApi)[keyof typeof TypeAmazonConnectServiceCalculatedAttributesApi]
  | (string & {});

export const typeAmazonConnectServiceCalculatedAttributesApiSchema: EnumSchema<TypeAmazonConnectServiceCalculatedAttributesApi> =
  s.enumOf<TypeAmazonConnectServiceCalculatedAttributesApi>(TypeAmazonConnectServiceCalculatedAttributesApi);
