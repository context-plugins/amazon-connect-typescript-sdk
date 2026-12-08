import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Define whether to include or exclude the profiles that fit the segment criteria. */
export const IncludeAmazonConnectServiceOperationsApi = {
  All: "ALL",
  Any: "ANY",
  None: "NONE",
} as const;
export type IncludeAmazonConnectServiceOperationsApi =
  | (typeof IncludeAmazonConnectServiceOperationsApi)[keyof typeof IncludeAmazonConnectServiceOperationsApi]
  | (string & {});

export const includeAmazonConnectServiceOperationsApiSchema: EnumSchema<IncludeAmazonConnectServiceOperationsApi> =
  s.enumOf<IncludeAmazonConnectServiceOperationsApi>(IncludeAmazonConnectServiceOperationsApi);
