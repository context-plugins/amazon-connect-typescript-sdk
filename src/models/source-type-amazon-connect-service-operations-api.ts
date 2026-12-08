import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Defines how to interact with the source data. */
export const SourceTypeAmazonConnectServiceOperationsApi = {
  All: "ALL",
  Any: "ANY",
  None: "NONE",
} as const;
export type SourceTypeAmazonConnectServiceOperationsApi =
  | (typeof SourceTypeAmazonConnectServiceOperationsApi)[keyof typeof SourceTypeAmazonConnectServiceOperationsApi]
  | (string & {});

export const sourceTypeAmazonConnectServiceOperationsApiSchema: EnumSchema<SourceTypeAmazonConnectServiceOperationsApi> =
  s.enumOf<SourceTypeAmazonConnectServiceOperationsApi>(SourceTypeAmazonConnectServiceOperationsApi);
